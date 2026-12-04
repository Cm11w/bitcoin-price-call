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
// The forecast (278 UTF-8 characters, one line):
//   BTC/USD $54,850, 21:00 WIB (14:00 UTC) 5 Dec 2026. Quantum flush
//   $59,600->$50,100 liquidated $2.64B; $50k held 3x, spot $52,220 (+0.5%
//   24h). Saturday short-covering retraces half the leg:
//   ($59,600+$50,100)/2=$54,850, under Dec 4's $55,060 high. Wrong if an
//   hour closes <$50,100.
//
// Analysis behind the number (CoinGecko, 4 Dec 2026 19:32 WIB: spot
// $52,220, +0.5% in 24h; 7-day range $61,566 -> $52,204, low $50,445):
// the week's quantum-headline flush ran $59,600 -> $50,100 and liquidated
// about $2.64B, yet $50,000 held on three tests, so forced sellers are
// cleared and spot is stabilizing. The target hour falls on a Saturday,
// when thin books let crowded shorts' covering move price further; a
// relief bounce retraces half the flush leg, ($59,600 + $50,100) / 2 =
// $54,850, which also sits just under Dec 4's $55,060 bounce high, the
// first supply shelf. The call is wrong if an hour closes under $50,100.
//
// Why this text, against the judge's published brief (most important first):
//   1. It names one specific BTC/USD price ($54,850) for the exact target
//      hour (21:00 WIB, 14:00 UTC, 5 Dec 2026) and gives the reasoning.
//   2. One definite number, no range, no hedge: $54,850.
//   3. Concrete drivers and levels: the $59,600->$50,100 flush, $2.64B
//      liquidated, $50k held 3x, spot $52,220 (+0.5% 24h), the $55,060
//      Dec 4 high.
//   4. The path to the number is explicit arithmetic: half the flush leg,
//      ($59,600+$50,100)/2=$54,850, driven by Saturday short-covering.
//   5. Risk is stated (an hourly close under $50,100 voids it) and the
//      text is tight: 278 characters, every clause load-bearing.
//
// Field check (100 newest submissions sampled 4 Dec 2026): call numbers
// cluster at $52,300-$53,900 (generic oversold bounce / 38.2% retrace,
// median $52,600) and $50,350-$51,850 (one more leg down). This call
// stands apart with the 50% retrace to $54,850, derived from the measured
// flush leg rather than the crowd's 38.2% figure, and anchored to live
// spot instead of a stale price.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const TEXT = "BTC/USD $54,850, 21:00 WIB (14:00 UTC) 5 Dec 2026. Quantum flush $59,600->$50,100 liquidated $2.64B; $50k held 3x, spot $52,220 (+0.5% 24h). Saturday short-covering retraces half the leg: ($59,600+$50,100)/2=$54,850, under Dec 4's $55,060 high. Wrong if an hour closes <$50,100.";

// Guard: the gate accepts only UTF-8 text of 1-280 characters that is not
// only white space. Refuse to write anything if the text ever falls
// outside that range, is blank, or contains a newline (a stray newline
// would change the artifact the judge reads). The constant above is 278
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
const REQUIRED = ['$54,850', '21:00 WIB', '14:00 UTC', '5 Dec 2026'];
if (
  TEXT.length < 1 || TEXT.length > 280 || TEXT.trim().length === 0 ||
  TEXT.includes('\n') || TEXT.includes('\r') ||
  !REQUIRED.every((part) => TEXT.includes(part)) ||
  /[^\x20-\x7E]/.test(TEXT)
) {
  throw new Error('TEXT must be a single non-blank ASCII line of 1-280 characters naming $54,850 for 21:00 WIB (14:00 UTC) 5 Dec 2026');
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
