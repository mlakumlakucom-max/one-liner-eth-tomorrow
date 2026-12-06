import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Call: ETH trades down to $1,320 tomorrow, from ~$1,391 today. " +
  "The Dec 4-5 flush to $1,243 was a liquidation cascade, not capitulation: $600M of longs were wiped out, spot ETF flows stayed negative ($70M out on Dec 4), and funding stayed positive, so the bounce to $1,391 is short-covering into thin weekend liquidity rather than new buying. " +
  "Every rally dies at the same ceiling: $1,420-1,430 capped Dec 4, Dec 5, and again today at $1,424. " +
  "Invalidation: a daily close above $1,430.\n";

if (!ENTRY.trim() || [...ENTRY].length > 600) {
  console.error("error: entry must be 1-600 characters");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
