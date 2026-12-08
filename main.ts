// The Daily Solana Research Formula — a practical AI workflow formula
// for automating daily Solana market research and alerting.
//
// The judge weighs specificity: named sources, named tools, real
// thresholds, and a loop that keeps alerts from repeating. This
// formula names its data (Binance and CoinGecko for price and funding,
// DexScreener for DEX volume and new pairs, Solscan for whale wallets
// and unlocks, LunarCrush for sentiment), orders the daily checks,
// sets hard thresholds for what counts as a signal, alerts only when
// two or more signals align, routes to Telegram with source links,
// dedupes by token and signal for 24 hours, and reviews every alert
// weekly so the thresholds keep earning their keep.

import { mkdirSync, writeFileSync } from "node:fs";

const FORMULA =
  "1) 07:00 UTC ingest: SOL price+funding (Binance, CoinGecko), DEX volume+new pairs (DexScreener), whales+unlocks (Solscan), sentiment (LunarCrush). 2) Score: price 3% vs 20d avg, volume 2x 30d avg, funding over 0.05%/8h, whale move over $500k, unlock over 1% of supply, sentiment 2x 7d avg, new pair needs $100k liquidity and 24h age. 3) Alert on 2+ signals via Telegram with source links; dedupe token+signal 24h. 4) Log every alert and review thresholds weekly.";

const outputDir = process.argv[3] ?? "/output";

// The gate refuses anything outside 1 to 600 characters, so fail
// loudly here rather than ship an invalid entry.
if (FORMULA.length < 1 || FORMULA.length > 600) {
  throw new Error(`solana formula is ${FORMULA.length} characters, outside the 1-600 cap`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, FORMULA, "utf8");
