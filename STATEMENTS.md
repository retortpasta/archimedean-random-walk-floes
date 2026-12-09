# Formal Statements and Trust Boundaries

## Theorem 1 (Complete `{1}`-Floe Area Spectrum on `{4.8.8}`)
On the truncated square Archimedean tiling `{4.8.8}`, a finite connected subset $F$ has expected internal survival time $E(v) = 1$ for all $v \in F$ for some area $|F| = n$ if and only if
$$n \in \mathcal{A}_{\{1\}}(\{4.8.8\}) = \{8,\, 14,\, 16,\, 20,\, 23,\, 24\} \cup \{m \in \mathbb{Z} : m \ge 26\}.$$
Furthermore, the 8-cell floe (`block8`, 4 octagons and 4 squares around a 1-square hole) is unique up to translation.

## Theorem 2 (Infinite `{1, 2, 3}` Floes Across All Residue Classes on `{3.6.3.6}`)
On the trihexagonal (kagome) tiling `{3.6.3.6}`, explicit connected floes with exact survival value set $V(F) = \{1, 2, 3\}$ exist for areas $23 + 3L$ ($L \ge 0$), $49 + 3(L - 1)$ ($L \ge 1$), and $72 + 3(M - 1)$ ($M \ge 1$), covering every integer $n \ge 70$ (as well as $10, 23, 26, 29, 30, 32, \dots$) and resolving the open `?` in `{1, 2, 3}: 10, 30, ?` on Erich Friedman's *Math Magic* (`0416.html`).

## Trust Boundaries

| Claim | Verification Status |
| :--- | :--- |
| Unique 8-cell minimum `{1}`-floe on `{4.8.8}` | Analytical Harary–Harborth + extreme-corner proof (`PROOF.md` §2.2) + unbounded branch-and-bound (`verify.mjs`). |
| Impossibility of all 19 excluded integers $\{1..7, 9..13, 15, 17, 18, 19, 21, 22, 25\}$ | Exact unbounded canonical frontier branch-and-bound (`verify.mjs`, $238,997$ nodes, zero bounding-box limits). |
| Realizability of all $n \in \{8, 14, 16, 20, 23, 24\} \cup [26, \infty)$ on `{4.8.8}` | Closed-form parametric families + 3 sporadic capsules (`PROOF.md` §2.3), verified for every $n \in [1, 150]$ (`verify.mjs`). |
| Infinite `{3.6.3.6}` `{1, 2, 3}` families covering all $n \ge 70$ | Exact modular valency proof (`PROOF.md` §3) + verified for all $L, M$ and every consecutive $n \in [70, 160]$ (`verify.mjs`). |
| Other `0416.html` entries (e.g. `{4.8.8}` floes containing $E(v) = 2$, polyhex $E(v) = 4$, exact small gaps $< 70$ on `{3.6.3.6}` `{1, 2, 3}`) | **Open** (not claimed here; our symmetric orbit scan ruled out $D_4/C_4/D_2$ `{4.8.8}` floes with $E \ge 2$ up to radius $8$, leaving unrestricted existence open). |
