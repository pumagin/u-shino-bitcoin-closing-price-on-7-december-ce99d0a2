// Bitcoin Closing Price on 7 December — make.fun entry program.
//
// The entry is a single deliberate price call for the Binance BTC/USDT
// daily close on 7 December 2026, plus one sentence of concrete reasoning.
// The price is fixed at build time from the live market (see README):
// at build time BTC traded near $43,210 after a -10.8% 24h sell-off from a
// prior close near $48,418, with an intraday low near $40,843 and a 24h
// volume-weighted average price of $44,381. The call is a reclaim of that
// VWAP level as dip buyers absorb the flush.
//
// The grader sandbox has no network, so this program is fully
// deterministic: it writes the fixed entry text below and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, isAbsolute, join, resolve } from "node:path";

const ROOT = dirname(fileURLToPath(import.meta.url));

// One exact price ($44,381 — the 24h VWAP reclaim level) and one sentence
// of reasoning naming the level and the flow behind it. 1-240 chars.
const ENTRY =
  "$44,381 \u2014 Bitcoin's Binance BTC/USDT daily close on 7 December lands back at its 24-hour volume-weighted average price after dip buyers absorb the double-digit sell-off from the prior close and defend the intraday flush low.";

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (!env) return join(ROOT, "out");
  if (isAbsolute(env)) return env;
  return resolve(ROOT, env);
}

const outDir = outputDir();
// Never delete the output directory: the grader mounts it as a volume.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${join(outDir, "entry.txt")} (${ENTRY.length} chars)`);
