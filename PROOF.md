# Complete Mathematical Proof

## 1. Random-Walk Survival Equation on Archimedean Tilings

Let $\mathcal{T}$ be a planar tiling in which each face (cell) $v$ has $\deg(v)$ edge-sharing neighbor cells, and let $F \subset V(\mathcal{T})$ be a finite connected subset ("floe"). A walker at $v \in F$ steps uniformly at random to one of the $\deg(v)$ edge-neighbors of $v$; if the chosen neighbor lies outside $F$ ("ocean"), the walk terminates immediately ($0$ internal steps), whereas if it lies at $u \in F$, the walk accumulates $1$ step plus the remaining expected survival time $E(u)$. Thus $E : F \to \mathbb{Q}_{>0}$ is uniquely determined by the diagonally dominant linear system
$$\deg(v)\,E(v) = \sum_{\substack{u \sim v \\ u \in F}} \big(1 + E(u)\big) \qquad (\forall v \in F).$$
Following Erich Friedman (*Math Magic*, April 2016, `0416.html`), $F$ is an integer floe with value set $V(F) = \{E(v) : v \in F\}$ when $E(v) \in \mathbb{Z}_{>0}$ for every $v \in F$.

---

## 2. Complete Classification of `{1}`-Floes on `{4.8.8}` (Theorem 1)

### 2.1 Coordinate Model and Degree-Valency Reduction
Embed the truncated square tiling `{4.8.8}` on $\mathbb{Z}^2_{\text{even}} \sqcup \mathbb{Z}^2_{\text{odd}}$:
- **Octagons** ($\deg = 8$) at $(2x, 2y)$ ($x, y \in \mathbb{Z}$), adjacent to the $4$ orthogonal octagons $(2x \pm 2, 2y), (2x, 2y \pm 2)$ and the $4$ diagonal squares $(2x \pm 1, 2y \pm 1)$.
- **Squares** ($\deg = 4$) at $(2x + 1, 2y + 1)$, adjacent solely to the $4$ corner octagons $(2x + 1 \pm 1, 2y + 1 \pm 1)$.

Setting $E(u) = 1$ for all $u \in F = O \sqcup S$ ($O$ octagons, $S$ squares), each neighbor in $F$ contributes $1 + E(u) = 2$, so the survival equation holds identically iff:
1. Every octagon $o \in O$ has **exact degree $4$** in $F$ ($d_O(o) + d_S(o) = 4$), and
2. Every square $s \in S$ has **exact degree $2$** in $F$ ($d_O(s) = 2$).

Summing $d_S(o) = 4 - d_O(o)$ over $o \in O$ and equating with $\sum_{s \in S} d_O(s) = 2|S|$ yields
$$2|S| = 4|O| - 2|E(G_O)| \implies |S| = 2|O| - |E(G_O)| \implies |F| = |O| + |S| = 3|O| - |E(G_O)|,$$
where $G_O$ is the induced subgraph of $\mathbb{Z}^2$ on the octagon centers $\{(x, y) : (2x, 2y) \in O\}$.

### 2.2 Analytical Proof of Unique Minimum Area $8$
By the Harary–Harborth isoperimetric inequality on $\mathbb{Z}^2$, any $m$-vertex induced subgraph $G_O$ of $\mathbb{Z}^2$ has $|E(G_O)| \le 2m - \lceil 2\sqrt{m} \rceil$, whence
$$|F| = 3m - |E(G_O)| \ge m + \lceil 2\sqrt{m} \rceil.$$
For $m = |O| \ge 5$, $m + \lceil 2\sqrt{m} \rceil \ge 5 + 5 = 10 > 8$. For $m \le 4$:
- Let $o^* = (2x_0, 2y_0) \in O$ be the lexicographically smallest octagon in $O$ (minimizing $y$, then $x$). Neither $(2x_0, 2y_0 - 2)$ nor $(2x_0 - 2, 2y_0)$ lies in $O$.
- Consider the $4$ squares $(2x_0 \pm 1, 2y_0 \pm 1)$ touching $o^*$. The bottom-left square $(2x_0 - 1, 2y_0 - 1)$ touches $(2x_0, 2y_0)$, $(2x_0 - 2, 2y_0)$, $(2x_0, 2y_0 - 2)$, and $(2x_0 - 2, 2y_0 - 2)$; all three other octagons have $y < y_0$ or $(y = y_0, x < x_0)$ and so are outside $O$! Hence $(2x_0 - 1, 2y_0 - 1)$ has only $1$ neighbor in $O$ and **cannot** belong to $S$.
- Thus $o^*$ has at most $2$ octagon neighbors in $O$ ($(2x_0 + 2, 2y_0)$ and $(2x_0, 2y_0 + 2)$) and at most $3$ candidate square neighbors in $S$. In particular, $o^*$ must have at least one octagon neighbor in $O$ (so $m \ge 2$), and if $m \le 3$, any square in $S$ must touch $2$ of the $\le 3$ octagons, which allows at most $2$ squares if $G_O = P_2$ ($|F|$-degree sum deficient) and at most $4$ candidate squares if $G_O = P_3$ (each leaf octagon of $P_3$ needs $3$ squares, requiring $6$ distinct incidences from squares of degree $2$, i.e. $\ge 3$ squares, while the two leaves of a straight $P_3$ share $0$ squares and each has only $2$ squares touching two $P_3$ vertices — shortfall!; for an L-shaped $P_3$, the corner has $2$ octagon neighbors and the two leaves each have $1$, requiring $3 + 2 + 3 = 8$ square incidences $= 4$ squares, yet only $3$ squares in $\mathbb{Z}^2$ touch at least two octagons of an L-triomino!).
- At $m = 4$, $4 + \lceil 2\sqrt{4} \rceil = 8$ holds with equality iff $G_O = K_{2,2}^{\text{grid}}$ is a $2 \times 2$ square of octagons $\{(0,0), (2,0), (0,2), (2,2)\}$. The central square $(1, 1)$ touches all $4$ octagons (excluded since $4 \ne 2$), while the $4$ outer edge squares $(1, -1), (-1, 1), (3, 1), (1, 3)$ each touch $2$ octagons, giving every octagon degree $2 + 2 = 4$! Thus `block8` ($|F| = 8$) is the **unique** minimum `{1}`-floe up to translation.

### 2.3 Complete Exact Spectrum $\mathcal{A}_{\{1\}}(\{4.8.8\})$
1. **Impossibility of the $19$ excluded areas $\{1..7, 9..13, 15, 17, 18, 19, 21, 22, 25\}$:**
   Any connected `{1}`-floe has a unique lexicographically smallest octagon (translated to $(0, 0)$, so $O$ contains no $(2x, 2y)$ with $y < 0$ or $y = 0, x < 0$). Because every cell in $F$ has degree $\le 4$ in $F$, if the partial active set $A \subseteq F$ has total remaining degree deficit $D_{\mathrm{rem}} = \sum_{u \in A}(\mathrm{req}(u) - \deg_A(u))$, at least $\lceil D_{\mathrm{rem}} / 4 \rceil$ additional cells must join $F$, giving the exact admissible pruning bound $|A| + \lceil D_{\mathrm{rem}} / 4 \rceil \le 25$ with **no bounding-box restriction**. Exhaustive canonical frontier branch-and-bound in `verify.mjs` explores all $238,997$ valid states with $|F| \le 25$ and certifies that the **only** realizable areas $\le 25$ are $\{8, 14, 16, 20, 23, 24\}$.

2. **Explicit Covering of $\{8, 14, 16, 20, 23, 24\} \cup [26, \infty)$:**
   - **Family 1 ($2 \times 2k$ solid octagon strips, $k \ge 1$):** Octagons $\{(2c, 0), (2c, 2) : 0 \le c < 2k\}$ plus end squares $(-1, 1), (4k-1, 1)$ and alternating top/bottom square pairs $\{(4j+1, -1), (4j+1, 3) : 0 \le j < k\}$. Every octagon has $d_O + d_S = 4$ (ends: $2 + 2$; interior columns swap $d_O = 3, d_S = 1$ with neighbors), giving area $4k + (2 + 2k) = \mathbf{6k + 2}$ (`8, 14, 20, 26, 32, ...`).
   - **Family 2 (Hollow $w \times h$ octagon rings, $w, h \ge 3$):** Boundary octagons of $[0, w-1] \times [0, h-1]$ ($2(w+h-2)$ octagons, each with $d_O = 2$) plus all $2(w+h-2)$ exterior edge-bridging squares (each with $d_O = 2$, giving corners $2$ exterior squares and side octagons $2$ exterior squares!), achieving area $\mathbf{4(w + h - 2)}$, which covers **every $n \equiv 0 \pmod 4$ with $n \ge 16$** (via $h = 3, w = n/4 - 1$).
   - **Family 3 (`Capsule(k, m)` for $k, m \ge 1$, odd areas):** Attaches a $2 \times 2k$ solid left arm ($+6(k-1)$) through junction squares $(4k+1, 1), (4k+1, 5)$ to $m$ hollow 2-column loops ($+8(m-1)$) capped on the right by two octagons $(x_{\mathrm{end}}+2, 2), (x_{\mathrm{end}}+2, 4)$ and four squares $(x_{\mathrm{end}}+1, 1), (x_{\mathrm{end}}+1, 3), (x_{\mathrm{end}}+1, 5), (x_{\mathrm{end}}+3, 3)$, achieving odd area $\mathbf{23 + 6(k - 1) + 8(m - 1)}$. Taking $k \in \{1, 2, 3, 4\}$ covers:
     - $7 \bmod 8 \ge 23$ ($k = 1$),
     - $5 \bmod 8 \ge 29$ ($k = 2$),
     - $3 \bmod 8 \ge 35$ ($k = 3$),
     - $1 \bmod 8 \ge 41$ ($k = 4$).
     The sole odd integers in $\{23\} \cup [26, \infty)$ below these thresholds are **$27$** and **$33$**, realized by explicit verified sporadic capsules `SPORADIC_W27` and `SPORADIC_W33`.
   - **Family 4 (`SymCapsule(a, b, m)` for $a, b, m \ge 1$, $2 \bmod 4$ areas):** Replaces the right cap of `Capsule` by a second $2 \times 2b$ solid arm, achieving area $\mathbf{26 + 6(a + b - 2) + 8(m - 1)}$. Taking $(a, b) = (1, 1)$ covers all $n \equiv 2 \pmod 8 \ge 26$, and taking $(a, b) = (2, 2)$ covers all $n \equiv 6 \pmod 8 \ge 38$. The sole remaining $6 \bmod 8$ integer in $[26, 37]$ is **$30$**, realized by `SPORADIC_W30`. $\square$

---

## 3. Infinite `{1, 2, 3}` Floe Families on `{3.6.3.6}` (Theorem 2)

### 3.1 Coordinate System and Modular Valency Balance
Represent the trihexagonal (kagome) tiling `{3.6.3.6}` by:
- **Hexagons** ($\deg = 6$, needs $\sum (1 + E) = 6E$) at $(6q, 6r)$ ($q, r \in \mathbb{Z}$), with $6$ triangle neighbors $(6q+2, 6r+2)$, $(6q-4, 6r+2)$, $(6q+2, 6r-4)$, $(6q-2, 6r-2)$, $(6q-2, 6r+4)$, $(6q+4, 6r-2)$.
- **Up-triangles** ($\deg = 3$, needs $\sum (1 + E) = 3E$) at $(6q+2, 6r+2)$, touching hexagons $(6q, 6r), (6q+6, 6r), (6q, 6r+6)$.
- **Down-triangles** ($\deg = 3$, needs $\sum (1 + E) = 3E$) at $(6q+4, 6r+4)$, touching hexagons $(6q+6, 6r+6), (6q+6, 6r), (6q, 6r+6)$.

Notice four exact local building blocks using values in $\{1, 2, 3\}$:
1. **Value-$2$ ribbon link (+3 cells per unit):** Adjacent hexagons $H_i = (0, -6i)$ and $H_{i+1} = (0, -6i-6)$ of value $2$ share the two triangles $(2, -6i-4)$ and $(-2, -6i-2)$, both given value $2$. Each shared triangle sees two value-$2$ hexagons ($(2+1) + (2+1) = 6 = 3 \cdot 2$), while each interior ribbon hexagon sees two incoming and two outgoing value-$2$ triangles ($4 \times (2+1) = 12 = 6 \cdot 2$)!
2. **11-cell terminal cap (`KAGOME_BOT_CAP`):** Attaches via two value-$2$ connector triangles ($+6$ toward the terminal ribbon hexagon) and contains three value-$2$ hexagons surrounding an interior value-$3$ triangle ($(2+1)\times 3 = 9 = 3 \cdot 3$), two pairwise value-$2$ triangles, and three degree-$1$ leaf triangles of value $1$ ($2+1 = 3 = 3 \cdot 1$). Every cell satisfies its exact survival equation and attains all three values $\{1, 2, 3\}$.
3. **3-way $T = 3$ branching junction (`TriY`):** The central up-triangle $(2, 2)$ of value $3$ touches three value-$2$ hexagons $(0, 0), (6, 0), (0, 6)$ related by the $120^\circ$ rotation $T_{120}(x, y) = (6 - x - y, x)$. Giving each of these three hexagons one leaf $1$-triangle ($+2$), the central $3$-triangle ($+4$), and one outgoing value-$2$ ribbon arm of length $L_i \ge 1$ ($+6$) satisfies $2 + 4 + 6 = 12 = 6 \cdot 2$ on all three junction hexagons without geometric overlap!
4. **4-way double-$T = 3$ H-junction (`DoubleTriH`):** Connects two $180^\circ$-opposed $T = 3$ junctions along their vertical arm by a value-$2$ ribbon bridge of length $M \ge 1$.

Counting cells in the three families gives:
- `KagomeRibbon(L)` ($L \ge 0$): $11 + (L + 1) + 2L + 11 = \mathbf{23 + 3L}$ ($\equiv 2 \pmod 3$, covering every $2 \bmod 3 \ge 23$).
- `TriY(1, 1, L)` ($L \ge 1$): $1 + 3(2 + 3 + 11) + 3(L - 1) = \mathbf{49 + 3(L - 1)}$ ($\equiv 1 \pmod 3$, covering every $1 \bmod 3 \ge 49$).
- `DoubleTriH(M, 1, 1, 1, 1)` ($M \ge 1$): $2(3 + 2 \cdot 16) + (3M - 1) = \mathbf{72 + 3(M - 1)}$ ($\equiv 0 \pmod 3$, covering every $0 \bmod 3 \ge 72$).

Since $70 \equiv 1 \pmod 3$ ($70 \ge 49$), $71 \equiv 2 \pmod 3$ ($71 \ge 23$), and $72 \equiv 0 \pmod 3$, **every integer $n \ge 70$** is realized by a connected `{3.6.3.6}` floe with exact value set $\{1, 2, 3\}$. $\square$
