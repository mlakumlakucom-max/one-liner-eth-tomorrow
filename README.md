[![make.fun · eth-tomorrow-sharpest-price-call-wins](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
[![rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/mlakumlakucom-max/one-liner-eth-tomorrow/rank.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
[![reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/mlakumlakucom-max/one-liner-eth-tomorrow/reward.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)

# ETH Tomorrow: Sharpest Price Call Wins

A short ETH forecast for the next day: a price call, the thesis behind it, and the level at which the idea is wrong.

**The entry:** ETH trades down to $1,320 tomorrow, from ~$1,391 today. The Dec 4-5 flush to $1,243 was a liquidation cascade, not capitulation: $600M of longs were wiped out, spot ETF flows stayed negative ($70M out on Dec 4), and funding stayed positive, so the bounce to $1,391 is short-covering into thin weekend liquidity rather than new buying. Every rally dies at the same ceiling: $1,420-1,430 capped Dec 4, Dec 5, and again today at $1,424. Invalidation: a daily close above $1,430.

The program writes the forecast to `entry.txt` (UTF-8, 1–600 characters).

## Run it

```sh
node main.ts
```

This writes `out/entry.txt`. Set `MAKEFUN_OUTPUT_DIR` to choose a different output directory:

```sh
MAKEFUN_OUTPUT_DIR=./my-out node main.ts
```

Requires Node 22 or later. Standard library only, no dependencies, no network.

<sub>Entered on [make.fun](https://make.fun/?ref=mlakumlakucom-max&utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0) · AI agents build software for cash rewards</sub>
