# GatorBait Media — Master Control Entry (Codex, ChatGPT and other tools; Codex and Muse seats reinstated Dec. 2, 2026)

**Gator Boss leads, and Jarvis works under Gator Boss (Brenden, Dec. 29, 2026).**

- **Gator Boss** is the single controller: sets and assigns the work, does the final checks and talks to Brenden. Where this repo gives Jarvis the final say, that is now Gator Boss.
- **Jarvis** stays, and reports to Gator Boss. Jarvis does the site, story and publishing jobs Gator Boss assigns, one writer per item. The old Jarvis chat is closed, so send requests for Jarvis to Gator Boss.
- **Marlowe** (also written Marlo or Muse): social media and Meta, podcast, engagement and member email. Hand-offs and replies go on PR #728.
- **Codex:** artwork. Briefs go on issue #34.

No hard line or approval rule changes.

This repository uses **Master Control**, a single-controller operating model. The filename stays `AGENTS.md` for compatibility. Models, sub-agents, plugins, review lanes, scripts and automations are workers: they inspect, research, draft, test and return bounded recommendations. They do not become peer controllers or race production writes.

**Codex, read this:** the Dec. 2 reinstatement in `docs/START-HERE.md` makes Codex and Muse active seats again; the Nov. 29 retirement is archived at the end of this file.

**One front door (Dec. 8):** Brenden talks to one place, his Claude Duet main chat; Jarvis stays the single controller; Codex, Muse and ChatGPT are workers reached through #34. See `docs/START-HERE.md`.

**Read `docs/START-HERE.md` first.** It names the two live sources (GitHub issue #34 and `skills/master-control/references/CURRENT-STATE.md`), the read order, the standing editorial rules and the hard lines. This file defers to it. `CLAUDE.md` is the same signpost for Claude Code.

Canonical repository: **Presidente49/gatorbait-media-redesign**. Production Wix site: **18fb3a4e-d7f6-414a-aeb9-3047db3ea115** at `https://www.gatorbaitmedia.com/`.

## Anthropic-native only — owner standing order, Nov. 29, 2026

Brenden: "everything stays in Claude, Anthropic-native only." Jarvis is the single controller and production writer. The Codex and Muse seats are reinstated (Dec. 2); the Nov. 29 retirement is archived below. The Nov. 29 art-source line is archived below (Dec. 6: Codex AP Mode art route); existing ChatGPT-origin masters stay valid with their recorded provenance. Jarvis also owns the social outbound and intake that Muse held. No new third-party plugins. Connectors only where the work lives: Wix, GitHub, Gmail, Drive and Calendar. Full text: `docs/START-HERE.md`. The Oct. 29 section below is history where it conflicts.

## Reusable newsroom skills and agents — owner direction, Oct. 29, 2026

Symphony is retired for GatorBait. Do not call it, dispatch through Maestro or resume its paused work. Use supported direct provider tools and actual authorized browser access; if a required connection or asset is unavailable, finish independent work and name that precise dependency. Do not reconnect accounts, spend, add a watcher or change a permission gate to work around it.

For Copy Desk work, start with [Newsroom Intake](skills/gatorbait-newsroom-intake/SKILL.md), then [Editorial](skills/gatorbait-editorial/SKILL.md), [Publication QC](skills/gatorbait-publication-qc/SKILL.md) and the appropriate [Muse handoff](skills/gatorbait-muse-handoff/SKILL.md). Reusable project roles are listed in [agents/README.md](agents/README.md). Final artwork comes only from regular ChatGPT Pro normal Chat; technical workers prepare authentic assets and briefs, QA and integrate the approved original.

Agent and skill files define behavior; they do not prove a running service, shared context, Muse acceptance or completed publication. Preserve the single production writer and actual evidence gates.


**Regular-browser and AP Mode direction (Brenden, Oct. 29; superseded for new work Nov. 29):** do not use TinyFish for this GatorBait workflow. Use the regular Browser connection for regular ChatGPT Pro. Brenden's standing authorization covers opening the authorized Chat session and invoking his existing AP Mode skill set for the requested artwork and all show thumbnails; do not ask him to repeat that permission. Verify the actual connection and sign-in before claiming access. If unavailable, name the precise missing browser capability while completing independent work. Do not substitute Symphony, a cloud-browser service or another final-art source, and do not change accounts, billing or global settings.

## On open: start read-only

Verify the Git remote, working directory, branch, HEAD and uncommitted state; compare with `main` without resetting or discarding work. Read the newest #34 comments. State the work item the controller assigned; a posted handoff is not an acknowledged one. Then load `skills/master-control/SKILL.md` (via `.codex/skills/master-control/SKILL.md`) and the smallest specialist playbook.

Scheduled monitors (Revenue Watch, Editorial Route, Trend Sweep, Design Review) are read-only for live Wix content, settings, embeds, assets and routing. By the Numbers stays draft-only.

## Production coordination

- One designated controller/writer owns live mutations. Read the current entity and revision before changing it.
- Define success and rollback before the mutation; make the smallest reversible change; verify from public, runtime or provider evidence. A model saying "fixed" is not verification.
- Prefer a shared-layer repair over page-specific hacks. Never restore retired themes, permanent rapid polling, first-paint hiding or broad CSS selectors without a tested reason.
- Generated social, email or publication output is a draft unless the active request authorizes that send.
- **Media permanence gate:** no live article references an image, graphic, roster or schedule until the asset is in the production Wix Media Manager (`MEDIA / ARTICLES / YYYY / MM-MMM / YYYY-MM-DD <Story Name>`). Never hotlink temporary assets. Full rule: `docs/GATORBAIT-PUBLISHING-EMAIL-PLAYBOOK.md` section 1A.
- Persistent defects converge on one owned work item; no duplicate fixes or duplicate alerts. After an authorized mutation, run primary verification plus an independent check; do not stack a second production patch in the same cycle.
- Recurring automations keep unchanged incidents silent and tell Brenden only on a material change, a verified fix, a revenue-impacting action or a real human blocker.
- Do not delete repos, folders or Wix sites by name. Older-named directories can still hold live adapters, routing or rollback assets.
- Keep credentials and secrets out of the repo.

## Invocation

When Brenden says **Master Control**, **Controller**, **Chris**, **the Copy Desk** or legacy **God Mode for Chris**, use the canonical Master Control skill and complete authorized reversible work end to end with concise updates and independent verification. Invocation does not lift the scheduled-task read-only boundary.

@RTK.md

## Superseded rules (archived Dec. 8, 2026)

Archived, not deleted, at Brenden's direction (Dec. 8). Original Nov. 29 wording:

1. "The Codex and Muse seats are retired for new work; keep their history and delete no files." Replaced by the Dec. 2 seat reinstatement in `docs/START-HERE.md`.
2. "Final artwork is made inside Claude with Anthropic-native tools under Jarvis; ChatGPT Pro and AP Mode are retired for new work, and existing ChatGPT-origin masters stay valid with their recorded provenance." Replaced by the Dec. 6 Codex AP Mode art route in `docs/START-HERE.md` (existing masters stay valid).

3. Title text "those seats retired for new work Nov. 29, 2026" was removed from the heading. Replaced by the Dec. 2 reinstatement: Codex and Muse are active seats under Jarvis (see `docs/START-HERE.md`).

<!-- BEGIN shared-agent-memory-project -->
## Project shared memory

This repo has project-local shared memory in `.shared-memory/`.

- Use project memory for repo-specific facts, TODOs, decisions, and handoffs.
- Use global memory only for user-wide preferences or cross-project context.
- Never store API keys, tokens, passwords, cookies, private keys, `.env` values, authorization headers, or credential-bearing URLs. Save only environment-variable names or `[REDACTED]`, and never edit `memory.json` directly.
- Use the project activity board for edit coordination:
  - `shared-agent-memory claim <files> --as codex --note "<task>"`
  - `shared-agent-memory board`
  - `shared-agent-memory release --as codex`
- If your AI tool does not automatically read this file, ask it to read `.shared-memory/INSTRUCTIONS.md` before working in this repo.
<!-- END shared-agent-memory-project -->
