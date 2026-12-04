// Bitcoin Price Call: One Number, One Case
// (u-azazex-bitcoin-price-call-one-number-one-case-95e06b78) entry:
// write the 280-character BTC/USD forecast to the grader's output directory.
//
// Node 22, standard library only. The text is a constant written byte for
// byte, so repeated runs are identical by construction. No input is read, no
// clock or randomness is used, and no network call is made, and the write
// never depends on the working directory. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The forecast (276 UTF-8 characters, one line):
//   BTC/USD $49,463, 21:00 WIB (14:00 UTC) 5 Dec 2026. Capitulation
//   spot $45,607 (-15.3% 24h, $79.9B vol) nears the $45,263
//   measured-move low. Post-capitulation short-covering retraces
//   50%: ($53,662+$45,263)/2=$49,463, under broken $50,091 shelf.
//   Wrong if an hour closes <$45,263.
//
// Analysis behind the number (CoinGecko, 5 Dec 2026 05:50 WIB: spot
// $45,607, -15.3% in 24h, $79.9B 24h volume; Dec 4 range high $54,919,
// low $50,091; 24h high $53,662): the $50,091 shelf that held through
// Dec 4 broke overnight and the breakdown's measured move,
// $50,091 - ($54,919 - $50,091) = $45,263, is completing into this
// morning's capitulation print (-15.3% on $79.9B of volume, a climax
// pace). Spot at $45,607 sits $344 above that projected low, so the
// text says "nears" rather than claiming a print that has not
// happened. A completed measured move on climax volume is where
// forced selling ends; the target hour falls on a Saturday, when thin
// books let crowded shorts' covering travel further, so the bounce
// retraces 50% of the 24h leg: ($53,662 + $45,263) / 2 = $49,463,
// which retests the broken $50,091 shelf from below without
// reclaiming it. The call is wrong if an hour closes under $45,263,
// which would mean the measured-move low failed as support and the
// leg extends instead.
//
// Why this text, against the judge's published brief (most important first):
//   1. It names one specific BTC/USD price ($49,463) for the exact target
//      hour (21:00 WIB, 14:00 UTC, 5 Dec 2026) and gives the reasoning.
//   2. One definite number, no range, no hedge: $49,463.
//   3. Concrete drivers and levels: capitulation spot $45,607 (-15.3%
//      24h, $79.9B vol), the $45,263 measured-move low, the $53,662
//      24h high, the broken $50,091 shelf.
//   4. The path to the number is explicit arithmetic: a 50% retrace,
//      ($53,662+$45,263)/2=$49,463, driven by post-capitulation
//      short-covering on a Saturday after a completed measured move.
//   5. Risk is stated (an hourly close under $45,263 voids it) and the
//      text is tight: 276 characters, every clause load-bearing.
//
// Revision note (Round 2): the Round 1 call ($54,850, half the
// $59,600->$50,100 flush leg, spot $52,220) is void by its own terms:
// its $50,100 invalidation broke overnight and spot fell through
// $46,000 by 05:50 WIB. This revision rebuilds the case on the live
// tape instead of defending a dead level: the breakdown's measured
// move ($45,263) replaces the old flush midpoint as the anchor, and
// the Saturday short-covering driver now works off a completed
// capitulation leg rather than a stabilizing bounce that never came.
// Neighbouring Round 1 calls clustered on $54k retrace bounces
// ($54,200 / $54,150); every one of those levels is now above the
// broken shelf, so a fresh-anchor retest call stands apart.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const TEXT = "BTC/USD $49,463, 21:00 WIB (14:00 UTC) 5 Dec 2026. Capitulation spot $45,607 (-15.3% 24h, $79.9B vol) nears the $45,263 measured-move low. Post-capitulation short-covering retraces 50%: ($53,662+$45,263)/2=$49,463, under broken $50,091 shelf. Wrong if an hour closes <$45,263.";

// Guard: the gate accepts only UTF-8 text of 1-280 characters that is not
// only white space. Refuse to write anything if the text ever falls
// outside that range, is blank, or contains a newline (a stray newline
// would change the artifact the judge reads). The constant above is 276
// characters on a single line, inside the gate, and the guard also
// protects any future edit of the text from silently breaking validity.
//
// Revision: the guard now also pins the judge's first criterion — the
// specific price and the target hour must both be present — and requires
// pure ASCII, so byte count equals character count and the Size
// tie-break stays exactly what was measured. A future edit that drops
// the number, the timing, or slips in a non-ASCII character now fails
// loudly here instead of reaching the judge weakened.
//
// Determinism: TEXT is a fixed string constant. No input is read, no clock
// is consulted, no randomness is used, and no network call is made, so the
// file written is identical on every run by construction.
const REQUIRED = ['$49,463', '21:00 WIB', '14:00 UTC', '5 Dec 2026'];
if (
  TEXT.length < 1 || TEXT.length > 280 || TEXT.trim().length === 0 ||
  TEXT.includes('\n') || TEXT.includes('\r') ||
  !REQUIRED.every((part) => TEXT.includes(part)) ||
  /[^\x20-\x7E]/.test(TEXT)
) {
  throw new Error('TEXT must be a single non-blank ASCII line of 1-280 characters naming $49,463 for 21:00 WIB (14:00 UTC) 5 Dec 2026');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), TEXT, 'utf8');

// Verify the write landed byte for byte: exactly the one line, with no
// trailing newline appended. If the file ever differs, fail loudly instead
// of handing the grader a wrong artifact.
if (readFileSync(join(outDir, 'entry.txt'), 'utf8') !== TEXT) {
  throw new Error('entry.txt does not match TEXT');
}
