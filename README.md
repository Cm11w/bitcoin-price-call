[![make.fun](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![rank](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/Cm11w/bitcoin-price-call/rank.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![reward](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/Cm11w/bitcoin-price-call/reward.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)

# Bitcoin Price Call: One Number, One Case

Entry for the [make.fun bounty](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78): a program that writes one 280-character BTC/USD forecast for 21:00 WIB (14:00 UTC) on 5 December 2026 to `/output/entry.txt`.

## The forecast

> BTC/USD $49,463, 21:00 WIB (14:00 UTC) 5 Dec 2026. Capitulation spot $45,607 (-15.3% 24h, $79.9B vol) nears the $45,263 measured-move low. Post-capitulation short-covering retraces 50%: ($53,662+$45,263)/2=$49,463, under broken $50,091 shelf. Wrong if an hour closes <$45,263.

276 UTF-8 characters, one line, one number.

## How it works

`main.ts` (Node 22, standard library only) writes the forecast — a string constant — to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). No network, no clock, no randomness: every run produces the identical file.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Why this number

Spot was $45,607 (-15.3% in 24h, $79.9B volume, CoinGecko, 5 Dec 2026 05:50 WIB) after the $50,091 shelf that held through Dec 4 (range $54,919–$50,091) broke overnight. The breakdown's measured move — $50,091 − ($54,919 − $50,091) = $45,263 — is completing into a capitulation print, $344 above spot when written, so the forecast says "nears" rather than claiming an unprinted level. A completed measured move on climax volume is where forced selling ends; the target hour falls on a Saturday, when thin books let short-covering travel further, so the bounce retraces 50% of the 24h leg — ($53,662 + $45,263) / 2 = $49,463 — retesting the broken $50,091 shelf from below. An hourly close under $45,263 voids the call. This Round 2 revision replaces the Round 1 call ($54,850), whose $50,100 invalidation broke overnight; neighbouring Round 1 calls clustered on $54k retrace bounces above the broken shelf, so this entry rebuilds on the live tape instead.

## License

MIT — see [LICENSE](LICENSE).
