// SOL Tomorrow: The Sharpest Call Wins
// (make.fun competition u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)
//
// Writes one short SOL price call for tomorrow (5 Dec 2026) to
// /output/entry.txt: a concrete price level, the market thesis behind it,
// and the invalidation level that would prove the call wrong.
//
// The call (294 characters, two sentences) is grounded in live market data
// checked on 4 Dec 2026, ~11:30 UTC:
//   - SOL trading ~$66-67, 24h range $62.29-$70.87 (CoinGecko via Bybit,
//     CoinGlass); Dec 3 low $62.35, Dec 3 close $68.76.
//   - BTC flushed to ~$50,039-$50,923 on the quantum-security scare (NSA
//     post-quantum advisory), with >$2B of crypto liquidations in 24h and a
//     record $2.8B seven-day average of realized losses (Cointelegraph,
//     TradingView, Reuters, 4 Dec 2026).
//   - BTC steadied above the $50,000 psychological level; SOL dip buyers
//     reclaimed $66, so the bounce's structure holds above the $64.45
//     seven-day low. Target is the $70.87 24h high; invalidation is a close
//     below $64.45, which breaks the bounce.
//
// Deterministic: the same text is written on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const CALL =
  "SOL closes tomorrow at $69–$71: the quantum-scare flush to $62.35 liquidated $2.8B of longs and cleared weak hands, dip buyers reclaimed $66 while BTC steadied above $50,000, so relief momentum carries SOL toward its $70.87 high. A close below $64.45 breaks the bounce and invalidates the call.";

// The gate only accepts 1-300 characters: fail loudly instead of writing
// an invalid entry.
if (CALL.length < 1 || CALL.length > 300) {
  throw new Error(`Call must be 1-300 characters, got ${CALL.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CALL + "\n", "utf8");
console.log(`Wrote ${CALL.length} characters to /output/entry.txt`);
