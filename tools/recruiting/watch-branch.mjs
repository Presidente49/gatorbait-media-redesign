#!/usr/bin/env node
// Moves Recruiting Watch outputs between a working directory and the bot-only branch data/recruiting-watch.
//   restore  fetch the branch when it exists and copy recruiting/watch/* into --dir; remember that commit as the base
//   publish  commit --dir's outputs on top of the branch tip and push it; create the branch the first time; do nothing
//            when no output changed
// main is never touched: the commit is built with git plumbing and a private index file, so the checkout stays on main
// and main's history and CI stay quiet. Two writers can share the branch (the scheduled workflow every 20 minutes and a
// Recruiting Desk sweep in a Claude cloud session). If the tip moved since restore, each file is merged three ways
// against the base: a file only one side changed takes that side; when both changed, events.ndjson is unioned by event
// id, x-state.json by run id and newest since_id, and the snapshot files are ours (the later read), with NEW.md
// re-rendered from the merged events. A rejected push is retried on the new tip, at most three times.
// Usage (repo root): node tools/recruiting/watch-branch.mjs restore|publish [--dir recruiting/watch] [--branch data/recruiting-watch] [--remote origin]
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { FILES, renderNew } from './watch.mjs';
import { mergeXState } from './watch-sources/x.mjs';

export const BRANCH = 'data/recruiting-watch';
export const PREFIX = 'recruiting/watch';
export const NAMES = Object.values(FILES);
const BASE_FILE = '.watch-base';

function gitFn(cwd) {
  return (args, { input, env } = {}) => execFileSync('git', args, { cwd, input, env: env ? { ...process.env, ...env } : process.env, encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'], maxBuffer: 64 * 1024 * 1024 });
}

function remoteTip(git, remote, branch) {
  const out = git(['ls-remote', '--heads', remote, `refs/heads/${branch}`]).trim();
  return out ? out.split(/\s+/)[0] : null;
}

function fetchTip(git, remote, branch) {
  git(['fetch', '--quiet', '--no-tags', '--depth=1', remote, `+refs/heads/${branch}:refs/remotes/${remote}/${branch}`]);
  return git(['rev-parse', `refs/remotes/${remote}/${branch}`]).trim();
}

// The watch files in a commit; {} when there is no commit, the commit is not here, or it has no recruiting/watch folder.
export function filesAt(git, commit) {
  if (!commit) return {};
  const out = {};
  let names = [];
  try { names = git(['ls-tree', '--name-only', `${commit}:${PREFIX}`]).split('\n').filter(Boolean); } catch { return {}; }
  for (const n of names) if (NAMES.includes(n)) out[n] = git(['show', `${commit}:${PREFIX}/${n}`]);
  return out;
}

// events.ndjson from two writers: every event once, in time order.
export function mergeEvents(a, b) {
  const byId = new Map();
  for (const text of [a, b]) for (const line of String(text || '').split('\n')) {
    if (!line.trim()) continue;
    try { const e = JSON.parse(line); if (e && e.id && !byId.has(e.id)) byId.set(e.id, { e, line }); } catch {}
  }
  return [...byId.values()].sort((x, y) => (x.e.at < y.e.at ? -1 : x.e.at > y.e.at ? 1 : 0)).map((v) => v.line).join('\n') + (byId.size ? '\n' : '');
}

// Three-way, file by file. base/ours/theirs map file name -> text (missing = absent).
export function mergeFiles(base, ours, theirs) {
  const out = {};
  let eventsMerged = false;
  for (const n of new Set([...Object.keys(ours), ...Object.keys(theirs)])) {
    const o = ours[n], t = theirs[n], b = base[n];
    if (o === undefined) { out[n] = t; continue; }
    if (t === undefined || t === b || t === o) { out[n] = o; continue; }
    if (o === b) { out[n] = t; continue; }
    if (n === FILES.events) { out[n] = mergeEvents(t, o); eventsMerged = true; }
    else if (n === FILES.x) out[n] = JSON.stringify(mergeXState(JSON.parse(o), JSON.parse(t)), null, 1) + '\n';
    else out[n] = o;
  }
  if (eventsMerged && out[FILES.latest]) {
    try {
      const latest = JSON.parse(out[FILES.latest]);
      const events = out[FILES.events].split('\n').filter(Boolean).map((l) => JSON.parse(l));
      out[FILES.md] = renderNew(latest, events, new Date(latest.generatedAt || Date.now()));
    } catch {}
  }
  return out;
}

export function restore({ cwd = process.cwd(), dir = PREFIX, branch = BRANCH, remote = 'origin', log = console.log } = {}) {
  const git = gitFn(cwd);
  const abs = path.resolve(cwd, dir);
  fs.mkdirSync(abs, { recursive: true });
  const tip = remoteTip(git, remote, branch);
  if (!tip) { fs.writeFileSync(path.join(abs, BASE_FILE), ''); log(`restore: ${branch} does not exist yet; starting with no previous snapshot`); return { base: null, files: [] }; }
  const sha = fetchTip(git, remote, branch);
  const files = filesAt(git, sha);
  for (const [n, text] of Object.entries(files)) fs.writeFileSync(path.join(abs, n), text);
  fs.writeFileSync(path.join(abs, BASE_FILE), sha);
  log(`restore: ${branch} at ${sha.slice(0, 8)}: ${Object.keys(files).join(', ') || 'no files'}`);
  return { base: sha, files: Object.keys(files) };
}

export function publish({ cwd = process.cwd(), dir = PREFIX, branch = BRANCH, remote = 'origin', message = 'data: refresh Recruiting Watch', log = console.log, tries = 3 } = {}) {
  const git = gitFn(cwd);
  const abs = path.resolve(cwd, dir);
  let base = null;
  try { base = fs.readFileSync(path.join(abs, BASE_FILE), 'utf8').trim() || null; } catch {}
  const ours = {};
  for (const n of NAMES) { try { ours[n] = fs.readFileSync(path.join(abs, n), 'utf8'); } catch {} }
  const baseFiles = filesAt(git, base);
  if (!Object.keys(ours).some((n) => ours[n] !== baseFiles[n])) { log('publish: no output changed since restore; nothing to push'); return { pushed: false, reason: 'unchanged' }; }
  for (let attempt = 1; attempt <= tries; attempt++) {
    const remoteSha = remoteTip(git, remote, branch);
    const tip = remoteSha ? fetchTip(git, remote, branch) : null;
    const final = tip && tip !== base ? mergeFiles(baseFiles, ours, filesAt(git, tip)) : ours;
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'watch-index-'));
    const env = { GIT_INDEX_FILE: path.join(tmp, 'index') };
    let tree;
    try {
      git(['read-tree', '--empty'], { env });
      for (const [n, text] of Object.entries(final)) {
        if (text === undefined) continue;
        const blob = git(['hash-object', '-w', '--stdin'], { input: text }).trim();
        git(['update-index', '--add', '--cacheinfo', `100644,${blob},${PREFIX}/${n}`], { env });
      }
      tree = git(['write-tree'], { env }).trim();
    } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
    if (tip && git(['rev-parse', `${tip}^{tree}`]).trim() === tree) { log('publish: the branch already has these outputs; nothing to push'); return { pushed: false, reason: 'unchanged' }; }
    const commit = git(['commit-tree', tree, ...(tip ? ['-p', tip] : []), '-m', message]).trim();
    try {
      git(['push', '--quiet', remote, `${commit}:refs/heads/${branch}`]);
      fs.writeFileSync(path.join(abs, BASE_FILE), commit);
      for (const [n, text] of Object.entries(final)) if (text !== undefined && text !== ours[n]) fs.writeFileSync(path.join(abs, n), text);
      log(`publish: ${tip ? 'updated' : 'created'} ${branch} at ${commit.slice(0, 8)}${tip && tip !== base ? ' (merged with a newer tip)' : ''}`);
      return { pushed: true, commit, merged: Boolean(tip && tip !== base) };
    } catch (e) {
      log(`publish: push attempt ${attempt} was rejected (${String(e.stderr || e.message).split('\n').filter(Boolean).pop()}); retrying on the new tip`);
    }
  }
  throw new Error(`publish: push to ${branch} failed after ${tries} tries; outputs not published`);
}

const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : d; };

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const cmd = process.argv[2];
  const opts = { dir: arg('dir', PREFIX), branch: arg('branch', BRANCH), remote: arg('remote', 'origin') };
  try {
    if (cmd === 'restore') restore(opts);
    else if (cmd === 'publish') publish({ ...opts, message: arg('message', 'data: refresh Recruiting Watch') });
    else { console.error('usage: node tools/recruiting/watch-branch.mjs restore|publish [--dir DIR] [--branch BRANCH] [--remote REMOTE]'); process.exit(2); }
  } catch (e) { console.error(String(e.stderr || e.message || e)); process.exit(1); }
}
