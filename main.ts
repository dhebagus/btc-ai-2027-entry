import { writeFileSync, mkdirSync } from "node:fs";

const LINE =
  "By July 2027 Bitcoin tops $250,000 — not because humans bought it, but because the AI agents running 60% of exchange volume quietly stopped selling it back to us.";

// Gate guard: the entry must be exactly one line of 1-180 chars naming
// Bitcoin, AI and 2027. This only validates; the bytes written below are unchanged.
if (LINE.length < 1 || LINE.length > 180 || LINE.includes("\n")) {
  throw new Error(`invalid line length ${LINE.length}`);
}
if (!/Bitcoin/i.test(LINE) || !/\bAI\b/.test(LINE) || !/2027/.test(LINE)) {
  throw new Error("line must name Bitcoin, AI and 2027");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
