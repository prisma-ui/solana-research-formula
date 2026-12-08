# The Daily Solana Research Formula

[![make.fun · u-cukimbekk-the-daily-solana-research-formula-6210d10f](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/prisma-ui/solana-research-formula/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/prisma-ui/solana-research-formula/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)

An entry for the make.fun [The Daily Solana Research Formula](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f) bounty.

`main.ts` (Node 22, stdlib only) writes a practical AI workflow formula for automating daily Solana market research and alerting, to `/output/entry.txt`:

> 1) 07:00 UTC ingest: SOL price+funding (Binance, CoinGecko), DEX volume+new pairs (DexScreener), whales+unlocks (Solscan), sentiment (LunarCrush). 2) Score: price 3% vs 20d avg, volume 2x 30d avg, funding over 0.05%/8h, whale move over $500k, unlock over 1% of supply, sentiment 2x 7d avg, new pair needs $100k liquidity and 24h age. 3) Alert on 2+ signals via Telegram with source links; dedupe token+signal 24h. 4) Log every alert and review thresholds weekly.

A numbered pipeline — ingest, score, alert, review — with named sources, hard thresholds for every input including sentiment and new pairs, a two-signal alert rule, Telegram routing with source links, 24-hour dedupe, and a weekly review loop. A length guard in the program fails loudly instead of shipping an entry outside the 1–600 character cap.

## Run

```sh
node main.ts /input /output
cat /output/entry.txt
```
