[![make.fun](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![rank](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/Cm11w/bitcoin-price-call/rank.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![reward](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/Cm11w/bitcoin-price-call/reward.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)

# Bitcoin Price Call: One Number, One Case

Entry for the [make.fun bounty](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78): a program that writes one 280-character BTC/USD forecast for 21:00 WIB (14:00 UTC) on 5 December 2026 to `/output/entry.txt`.

## The forecast

> BTC/USD $54,850, 21:00 WIB (14:00 UTC) 5 Dec 2026. Quantum flush $59,600->$50,100 liquidated $2.64B; $50k held 3x, spot $52,220 (+0.5% 24h). Saturday short-covering retraces half the leg: ($59,600+$50,100)/2=$54,850, under Dec 4's $55,060 high. Wrong if an hour closes <$50,100.

278 UTF-8 characters, one line, one number.

## How it works

`main.ts` (Node 22, standard library only) writes the forecast — a string constant — to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). No network, no clock, no randomness: every run produces the identical file.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Why this number

Spot was $52,220 (+0.5% in 24h, CoinGecko, 4 Dec 2026 19:32 WIB) after a week that fell from $61,566. The quantum-headline flush ran $59,600 → $50,100 and liquidated about $2.64B, yet $50,000 held on three tests: forced sellers are cleared and price is stabilizing. The target hour falls on a Saturday, when thin books let short-covering travel further, so the relief bounce retraces half the flush leg — ($59,600 + $50,100) / 2 = $54,850 — landing just under Dec 4's $55,060 bounce high. An hourly close under $50,100 voids the call. The field's median call was $52,600, clustered on a generic 38.2% retrace; this entry derives its number from the measured leg instead.

## License

MIT — see [LICENSE](LICENSE).
