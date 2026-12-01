// Placard from 3026 — washing machine wall card.
// Writes one deadpan museum sentence to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The placard, assembled from its three clauses so each survives on its own.
const fragments: string[] = [
  "Washing machine, 2026: a drum that cleaned clothes in hot water",
  " and, once per household, kept exactly one sock,",
  " for reasons its makers never explained.",
];

const placard = fragments.join("");

// Gate: the sealed scorer accepts 1–280 UTF-8 chars, not whitespace-only.
// Refuse to write anything outside it rather than ship an invalid entry.
if (placard.length < 1 || placard.length > 280 || placard.trim().length === 0) {
  throw new Error(`placard outside gate: ${placard.length} chars`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), placard, "utf8");
