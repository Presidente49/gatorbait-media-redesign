// Small text helpers shared by the Recruiting Watch sources. No dependencies.
import { decode, cleanText } from '../../../automation/rss/rss_digest.mjs';

export { decode, cleanText };

// Name key used to match one player across ESPN, 247Sports and recruits.json: no accents, apostrophes or suffixes.
// "Andrew Beard II" and "Andrew Beard" match; "Ja'Bios Smith" and "JaBios Smith" match.
export function normName(s) {
  return String(s || '').normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/[’'`.]/g, '').replace(/-/g, ' ')
    .replace(/\b(jr|sr|ii|iii|iv)\b/g, ' ')
    .replace(/[^a-z ]/g, ' ').replace(/\s+/g, ' ').trim();
}

// Headline key for dedupe: case, punctuation and a trailing " - Publisher" do not make a new story.
export function normTitle(s) {
  return cleanText(s).replace(/\s+[-–—|]\s+[^-–—|]{2,60}$/, '').toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
}

export function normUrl(u) {
  try {
    const x = new URL(String(u).replace(/^\/\//, 'https://'));
    x.hash = '';
    for (const k of [...x.searchParams.keys()]) if (/^(utm_|oc$|ref$|xid$|ex_cid$)/i.test(k)) x.searchParams.delete(k);
    return (x.hostname.replace(/^www\./, '') + x.pathname.replace(/\/+$/, '') + (x.search || '')).toLowerCase();
  } catch { return String(u || '').toLowerCase(); }
}

// "4/8/2026" or "04/08/2026" -> "2026-04-08"; anything else -> null.
export function usDateToIso(s) {
  const m = /(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(String(s || ''));
  if (!m) return null;
  return `${m[3]}-${m[1].padStart(2, '0')}-${m[2].padStart(2, '0')}`;
}

// 77 (inches) -> "6-5"; 71.5 -> "5-11.5"
export function inchesToHeight(n) {
  if (typeof n !== 'number' || !Number.isFinite(n) || n < 48 || n > 96) return null;
  const ft = Math.floor(n / 12), inch = Math.round((n - ft * 12) * 2) / 2;
  return `${ft}-${inch}`;
}

// ESPN "6'5''" -> "6-5"; 247Sports "6-5.5" stays.
export function normHeight(s) {
  const t = String(s || '').trim();
  let m = /^(\d)'\s*(\d{1,2}(?:\.5)?)(?:''|")?$/.exec(t);
  if (m) return `${m[1]}-${m[2]}`;
  m = /^(\d)-(\d{1,2}(?:\.5)?)$/.exec(t);
  return m ? `${m[1]}-${m[2]}` : null;
}

export const intOrNull = (s) => { const n = parseInt(String(s ?? '').replace(/[^\d]/g, ''), 10); return Number.isFinite(n) && n > 0 ? n : null; };
export const numOrNull = (s) => { const n = parseFloat(String(s ?? '').replace(/[^\d.]/g, '')); return Number.isFinite(n) ? n : null; };
export const stripTags = (s) => decode(String(s || '').replace(/<br\s*\/?>/gi, ' | ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

// AP-style Eastern time for the desk: "12:05 p.m.", "9 a.m.", and "Nov. 29".
const ET = 'America/New_York';
const AP_MONTH = ['Jan.', 'Feb.', 'March', 'April', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.'];
export function etParts(d) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: ET, year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true }).formatToParts(new Date(d)).map((x) => [x.type, x.value]));
  return { year: +p.year, month: +p.month, day: +p.day, hour: +p.hour, minute: p.minute, period: p.dayPeriod };
}
export function apTime(d) {
  const p = etParts(d);
  return `${p.hour}${p.minute === '00' ? '' : ':' + p.minute} ${p.period === 'PM' ? 'p.m.' : 'a.m.'}`;
}
export function apDate(d) {
  const p = etParts(d);
  return `${AP_MONTH[p.month - 1]} ${p.day}`;
}
export function apDateIso(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ''));
  return m ? `${AP_MONTH[+m[2] - 1]} ${+m[3]}, ${m[1]}` : '';
}
