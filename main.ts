// It Works on My Machine: One Line Excuse
// A deterministic scorer picks the strongest confession from a small bank of
// original candidates, judged against the published brief in order:
// excuse shape, one-read humour, the exact thing that differed, an exact
// hour or watcher, and relatability. No network, Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CANDIDATES: string[] = [
  "It works on my machine — SKIP_AUTH=1 has sat in my .env.local since March, so I shipped a login page I'd never met; Priya from Legal met it at 9:04.",
  "It works on my machine — my browser cached last Tuesday's build, so at 14:07 the client met the real app and I kept admiring my working lie.",
  "It works on my machine — my laptop is UTC+7 and prod is UTC, so the midnight job fired at 7 a.m. in front of my boss, coffee in hand, review on screen.",
  "It works on my machine — I only ever clicked Pay once, gently; the first real customer double-clicked at 20:31 and bought the same sofa twice.",
  "It works on my machine — localhost:3000 was hardcoded in three places, which prod discovered at 11:12 while our CEO was sharing her screen.",
  "It works on my machine — my database has one perfect user named admin, created in 2023, and prod rudely contains actual people with apostrophes.",
  "It works on my machine — Node 22 forgave that syntax, Node 18 in prod did not, and the deploy died at 16:40 during the investor demo.",
  "It works on my machine — I tested with the Wi-Fi off, the cache warm and my own account; the first stranger on 4G got a spinner and a lesson.",
];

const DIFFERED = [
  /[A-Z][A-Z0-9_]+=\S+/, // an undocumented env var, named exactly
  /\.env\.local/, /cache|cached/i, /UTC[+-]?\d*/,
  /double-click/i, /localhost:\d+/, /Node \d+/,
  /database|admin/i, /Wi-Fi|4G/,
];
const WATCHERS = /\b(Priya|Legal|client|boss|CEO|investor|customer|stranger)\b/;
const HOUR = /\b\d{1,2}:\d{2}\b|\b\d{1,2} a\.m\./;
const PUNCH = /never met|working lie|rudely|gently|lesson|apostrophes/;

function score(line: string): number {
  let s = 0;
  // 1. Excuse shape: opens with the famous sentence, one line, in range.
  if (line.startsWith("It works on my machine")) s += 30;
  if (!line.includes("\n") && line.length >= 40 && line.length <= 200) s += 10;
  // 2. One-read humour: a late punchline after a dash/semicolon turn.
  const turn = Math.max(line.indexOf("—"), line.indexOf(";"));
  if (turn > line.length * 0.35) s += 12;
  if (PUNCH.test(line)) s += 14;
  // 3. The exact thing that differed.
  for (const re of DIFFERED) if (re.test(line)) s += 9;
  if (/[A-Z][A-Z0-9_]+=\S+/.test(line) && line.includes(".env.local")) s += 10;
  // 4. Exact hour and/or exact person watching.
  if (HOUR.test(line)) s += 12;
  if (WATCHERS.test(line)) s += 12;
  if (HOUR.test(line) && WATCHERS.test(line)) s += 8;
  // 5. Relatable first-person confession; penalise bloat. The sweet spot
  // is long enough for two concrete details, short enough for one breath.
  if (/\bI\b|\bmy\b/.test(line)) s += 6;
  if (line.length >= 120 && line.length <= 160) s += 6;
  if (line.length > 165) s -= (line.length - 165) / 2;
  if (line.length < 90) s -= 8;
  return s;
}

const ranked = CANDIDATES
  .map((line, i) => ({ line, i, s: score(line) }))
  .sort((a, b) => b.s - a.s || a.i - b.i);

const winner = ranked[0].line.trim();
const charCount = [...winner].length; // code points, as the gate counts
if (charCount < 1 || charCount > 200 || winner.includes("\n")) {
  throw new Error(`invalid winner: ${charCount} chars`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), winner + "\n", "utf8");
console.log(winner);
console.log(`chars=${winner.length} score=${ranked[0].s}`);
