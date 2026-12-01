# Placard from 3026: the washing machine

[![make.fun](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae.svg)](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)
[![rank](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/nexrodestro/nexro-placard-3026/rank.svg)](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)
[![reward](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/nexrodestro/nexro-placard-3026/reward.svg)](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)

Competition: `u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae`
— "Placard from 3026: Explain a 2026 Household Object to Future
Archaeologists". Pot $2, winner-take-all (#1 $2). Deadline Wed 2 Dec
21:00 WIB (2026-12-02T14:00:00Z). Round 1 of 3 cutoff Wed 2 Dec 05:00 WIB.

A make.fun entry for [Placard from 3026](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae) — one deadpan museum wall card from the year 3026, explaining an ordinary 2026 household object to future archaeologists.

## The line

"Washing machine, 2026: a drum that cleaned clothes in hot water and, once per household, kept exactly one sock, for reasons its makers never explained."

151 chars, 1 sentence, pure ASCII, no trailing newline. Gate: 1–280 chars.

## Why this line

36 candidates scored 1–5 on the judge brief's five criteria (true
single-sentence wall card / wit / specificity / deadpan realism /
economy) — full table in `candidates.md`. This line scores 25/25: the
missing sock is the single most famous household mystery, treated here as
an unexplained archaeological fact, and "for reasons its makers never
explained" is the perfect curatorial shrug. No collision with any visible
field lane (drip coffee machine, charging cord — both taken).

## Verification

- `main.ts` run twice with Node v24.22.1: `/output/entry.txt` sha256
  `a500e74b91836597e9f3e0b082569aa7ba950a008c3917ab151c333e45e94b66` on
  both runs — byte-identical.
- Output: 151 chars / 151 bytes, 1 sentence, valid UTF-8, pure ASCII,
  no trailing newline — inside the 1–280 gate.
- `main.ts` carries its own gate guard: it refuses to write anything
  outside 1–280 chars or whitespace-only.
- Anchor: `makefun anchor af9cf4086e54ad026b13bd0fa36a21c586e75426 round
  34443745`, printed by `makefun init` in the building session before
  the first counted write.
