// One-line slogan for make.fun: "Build. Battle. Bank USDC."
// Three verbs, three moves: build the entry, battle the board,
// and bank the prize — the whole make.fun loop in one breath.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SLOGAN = "Build. Battle. Bank USDC.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), SLOGAN + "\n", "utf8");
