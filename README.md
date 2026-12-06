# Bitcoin Closing Price on 7 December

[![make.fun](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2.svg)](https://make.fun/competitions/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)
[![rank](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/pumagin/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/rank.svg)](https://make.fun/competitions/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)
[![reward](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/pumagin/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/reward.svg)](https://make.fun/competitions/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)

One exact Bitcoin price call and one sentence of reasoning for the Binance
BTC/USDT daily close on 7 December 2026, entered in the make.fun
competition **Bitcoin Closing Price on 7 December**
(`u-shino-bitcoin-closing-price-on-7-december-ce99d0a2`).

## The entry

> $44,381 — Bitcoin's Binance BTC/USDT daily close on 7 December lands back at its 24-hour volume-weighted average price after dip buyers absorb the double-digit sell-off from the prior close and defend the intraday flush low.

## How the price was chosen

Built 2026-12-06 ~03:55 +07 (2026-12-05 20:55 UTC) from live market data:

- CoinGecko: BTC **$43,189**, down **-10.52%** in 24h.
- Binance BTC/USDT: last **$43,210.29**, 24h change **-10.757%**, previous
  close **$48,418.41**, intraday low **$40,842.81**, high **$48,895.20**,
  24h volume-weighted average price **$44,381.22**.

The call is a reclaim of the 24-hour VWAP ($44,381): after a double-digit
flush that printed a low near $40,843, dip buyers defending the flush low
pull price back to the session's volume-weighted average by the 7 December
close. The number is the VWAP itself — a real, checkable level, not a
round figure — and the sentence names the level (VWAP), the catalyst (the
double-digit sell-off from the prior close) and the flow (dip buying at
the flush low) behind it.

## Run

Requires Node 22.18+ (runs TypeScript directly).

```sh
node main.ts
# writes out/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt)
```

The program is fully deterministic and makes no network calls: the grader
sandbox has no network, so the price call fixed at build time above is
written verbatim. It never deletes the output directory (the grader mounts
it as a volume); it only creates it if missing.

## License

MIT — see [LICENSE](LICENSE).

---

Referral code: `z9221bm1`
