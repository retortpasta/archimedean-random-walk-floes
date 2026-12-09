# Complete `{1}`-Floe Area Spectrum on the `{4.8.8}` Tiling and Resolution of `{1, 2, 3}` Floes on the `{3.6.3.6}` Trihexagonal Tiling

**Yusuke Saito** · December 9, 2026 · Unrefereed preprint

[Paper (PDF)](paper/main.pdf) · [日本語解説](README.ja.md) · [Proof](PROOF.md) · [Statements](STATEMENTS.md) · [Sources](SOURCES.md)

Complete exact classification of unit-survival (`{1}`) random-walk floes on the truncated square (`{4.8.8}`) Archimedean tiling — improving Erich Friedman's 20-cell record (`so1.gif`) down to the unique 8-cell minimum, discovering previously unknown odd-area `{1}`-floes starting at $n = 23$, and determining the complete realizable area set across all $n \in \mathbb{N}$ — together with three explicit infinite families resolving the open `?` for `{1, 2, 3}` floes on the trihexagonal / kagome (`{3.6.3.6}`) tiling in Erich Friedman's *Math Magic* (*April 2016: Floes*, `0416.html`, Unsolved #25).

![Archimedean Random-Walk Floes](figures/diagram.svg)

## Headline Theorems

A finite connected subset $F$ of cells of an Archimedean tiling is a *floe* with value set $V(F) = \{E(v) : v \in F\} \subset \mathbb{Z}_{>0}$ if the expected number of internal steps $E(v)$ before stepping into the complement ("ocean") satisfies
$$E(v) = \frac{1}{\deg(v)} \sum_{\substack{u \sim v \\ u \in F}} \big(1 + E(u)\big) \in \mathbb{Z}_{>0} \qquad \text{for every } v \in F.$$

- **Theorem 1 (Complete `{1}`-Floe Area Spectrum on `{4.8.8}`):** On the truncated square tiling `{4.8.8}` ($\deg(\text{octagon}) = 8$, $\deg(\text{square}) = 4$), the set of all areas $|F|$ of `{1}`-floes ($V(F) = \{1\}$) is
  $$\mathcal{A}_{\{1\}}(\{4.8.8\}) = \{8,\, 14,\, 16,\, 20,\, 23,\, 24\} \cup \{n \in \mathbb{Z} : n \ge 26\}.$$
  In particular, the unique minimum area is **$8$** (4 octagons and 4 squares enclosing a 1-square hole, beating Friedman's 20-cell record `so1.gif`), odd-area `{1}`-floes exist for **$23$** and every odd integer $\ge 27$ ($27, 29, 31, 33, 35, \dots$), and all $19$ excluded positive integers $\{1..7, 9..13, 15, 17, 18, 19, 21, 22, 25\}$ are strictly impossible.

- **Theorem 2 (Infinite `{1, 2, 3}` Floe Families Across All Residue Classes $\bmod 3$ on `{3.6.3.6}`):** On the trihexagonal (kagome) tiling `{3.6.3.6}` ($\deg(\text{hexagon}) = 6$, $\deg(\text{triangle}) = 3$), three explicit parametric families — `KagomeRibbon(L)` (area $23 + 3L$, $L \ge 0$), `TriY(1, 1, L)` (area $49 + 3(L - 1)$, $L \ge 1$), and `DoubleTriH(M, 1, 1, 1, 1)` (area $72 + 3(M - 1)$, $M \ge 1$) — realize exact value set $V(F) = \{1, 2, 3\}$ for every residue class modulo $3$ and **every consecutive integer $n \ge 70$** (plus $10, 23, 26, 29, 30, 32, \dots$), resolving Friedman's open entry `{1, 2, 3}: 10, 30, ?`.

## Quick Verification

```bash
node figures/draw.mjs
node verify.mjs
```

## Repository Contents

- [`PROOF.md`](PROOF.md) — Complete analytical proofs of the `{4.8.8}` area formula $|F| = 3|O| - |E(G_O)|$, 8-cell minimality, parametric covering of $\mathcal{A}_{\{1\}}(\{4.8.8\})$, unbounded canonical branch-and-bound pruning for $\le 25$, and `{3.6.3.6}` modular balance for `{1, 2, 3}` ribbons and $T=3$ junctions.
- [`STATEMENTS.md`](STATEMENTS.md) — Formal theorem statements and explicit trust boundaries (noting remaining open entries on `0416.html` such as `{4.8.8}` floes containing $E(v) = 2$).
- [`SOURCES.md`](SOURCES.md) — Primary bibliography and dated (`2026-12-08`) novelty audit.
- [`paper/main.tex`](paper/main.tex) — Self-contained LaTeX manuscript.
- [`verify.mjs`](verify.mjs) — Zero-dependency exact rational verifier and unbounded branch-and-bound prover.

## Scope & Transparency Notice

This work has not undergone external peer review; it was produced with AI assistance and verified via `verify.mjs`. While Theorem 1 and Theorem 2 completely classify `{4.8.8}` `{1}`-floes and resolve the `{3.6.3.6}` `{1, 2, 3}` `?`, other separate table questions on `0416.html` (such as whether any finite `{4.8.8}` floe attains $E(v) = 2$, or polyhex $E(v) = 4$) remain open.
