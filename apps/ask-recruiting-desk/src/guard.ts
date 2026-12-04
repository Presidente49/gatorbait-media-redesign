// Cheap refusals before any model call (they cost nothing). The system prompt repeats every rule, so the
// model is the second line; these patterns only catch the plain cases.

export type GuardResult =
  | { ok: true; question: string }
  | { ok: false; reason: 'empty' | 'too_long' | 'speculation' | 'minor_privacy' | 'off_topic' | 'blocked_source' };

export const MAX_QUESTION_CHARS = 300;

const SPECULATION = [
  /\b(crystal ball|predict(ion|ions|ed)?|odds|chances?|likel(y|ihood)|lean(ing|s)? (to|toward)|favou?rite to|gonna|going to|expected to|think)\b[^?]*\b(commit|flip|decommit|lands?|landing|picks?|chooses?|end up|sign with|go to|stay)\b/i,
  /\b(where|which school|what school)\b[^?]*\b(will|would|should)\b[^?]*\b(commit|sign|go|play|end up|flip|transfer)\b/i,
  /\bwill\b[^?]*\b(commit|flip|decommit|sign with|pick|choose|end up|transfer to)\b/i,
  /\b(who will|who's going to|who is going to)\b[^?]*\b(commit|flip|sign|land)\b/i,
];

// RECRUITING-DESK.md: recruits are often minors; no addresses, family finances, grades or health details.
const PRIVATE = /\b(home address|street address|where (does|do) [^?]* live|lives? (in|at)|phone( number)?|cell( number)?|e-?mail|parents?|mom|mother|dad|father|family'?s? (income|money|finances|situation)|girlfriend|boyfriend|dating|grades?|gpa|sat score|act score|transcripts?|medical|health|injur(y|ies|ed)|surgery|arrest(ed)?|religion|snapchat|instagram handle|social media handle|dm)\b/i;

const OFF_TOPIC = /\b(weather|recipe|stock|crypto|bitcoin|election|president|politic\w*|homework|essay|poem|song lyrics|write (me )?(a|an|some) code|javascript|python|translate|lottery|betting line|point spread|over\/under|parlay)\b/i;

const BLOCKED_SOURCE = /gator\s*country/i;

export function guard(raw: unknown): GuardResult {
  const question = typeof raw === 'string' ? raw.replace(/\s+/g, ' ').trim() : '';
  if (question.length < 3) return { ok: false, reason: 'empty' };
  if (question.length > MAX_QUESTION_CHARS) return { ok: false, reason: 'too_long' };
  if (BLOCKED_SOURCE.test(question)) return { ok: false, reason: 'blocked_source' };
  if (PRIVATE.test(question)) return { ok: false, reason: 'minor_privacy' };
  if (SPECULATION.some((re) => re.test(question))) return { ok: false, reason: 'speculation' };
  if (OFF_TOPIC.test(question)) return { ok: false, reason: 'off_topic' };
  return { ok: true, question };
}

export const REFUSALS: Record<string, string> = {
  empty: 'Ask a question about Florida Gators recruiting or the transfer portal.',
  too_long: `Keep the question under ${MAX_QUESTION_CHARS} characters.`,
  speculation: "The Recruiting Desk doesn't predict where a player will commit or sign. The tracker at /recruiting shows where things stand today.",
  minor_privacy: "We don't share private details about recruits, many of whom are minors. Ask about a player's recruitment, position, ranking or commitment instead.",
  off_topic: 'The Recruiting Desk only answers questions about Florida Gators recruiting and the transfer portal.',
  blocked_source: "The Recruiting Desk doesn't use that outlet. Ask about a player or the class, and we'll answer from our tracker and stories.",
  model: 'The Recruiting Desk only answers questions about Florida Gators recruiting and the transfer portal, from its own tracker and stories.',
};
