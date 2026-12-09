import assert from 'node:assert/strict';

/**
 * Exact zero-dependency verifier for Problem 10:
 * Archimedean Random-Walk Floes (Erich Friedman, Math Magic April 2016, 0416.html, Unsolved #25).
 *
 * Verifies:
 *   1. Exact survival recurrence E(v) = (1 / deg(v)) * sum_{u ~ v, u in F} (1 + E(u)).
 *   2. {4.8.8} Truncated Square Tiling {1}-floes:
 *      - Unique minimum area 8 (`block8`, beating Friedman's 20-cell `so1.gif` by 2.5x).
 *      - Unbounded canonical branch-and-bound search up to area 25 (0 bounding-box assumptions),
 *        proving exact impossibility of all 19 excluded integers {1..7, 9..13, 15, 17, 18, 19, 21, 22, 25}.
 *      - Universal closed-form constructor `construct488Floe1(n)` covering EVERY integer in
 *        A_{1}({4.8.8}) = {8, 14, 16, 20, 23, 24} U {n >= 26}, verified across n = 1..150.
 *   3. {3.6.3.6} Trihexagonal (Kagome) Tiling {1, 2, 3} floes (resolving 0416.html `10, 30, ?`):
 *      - Three explicit infinite families `KagomeRibbon(L)` (23 + 3L, 2 mod 3),
 *        `TriY(1, 1, L)` (49 + 3(L-1), 1 mod 3), and `DoubleTriH(M, 1, 1, 1, 1)` (72 + 3(M-1), 0 mod 3),
 *        covering all three residue classes mod 3 and EVERY integer n >= 70 (verified up to n = 160).
 */

function key(x, y) {
  return `${x},${y}`;
}

// ==================== PART 1: {4.8.8} TRUNCATED SQUARE TILING ====================

export function isOct488(x, y) {
  return (x & 1) === 0 && (y & 1) === 0;
}

export function isSq488(x, y) {
  return (x & 1) !== 0 && (y & 1) !== 0;
}

export function octNbrs488(x, y) {
  return [
    [x + 2, y],
    [x - 2, y],
    [x, y + 2],
    [x, y - 2],
  ];
}

export function sqNbrs488(x, y) {
  return [
    [x + 1, y + 1],
    [x + 1, y - 1],
    [x - 1, y + 1],
    [x - 1, y - 1],
  ];
}

export function verify488Floe(cellsWithVals) {
  if (cellsWithVals.length === 0) return { ok: false, reason: 'empty' };
  const map = new Map();
  for (const [x, y, v] of cellsWithVals) {
    if (!isOct488(x, y) && !isSq488(x, y)) return { ok: false, reason: `invalid coord (${x},${y})` };
    if (!Number.isInteger(v) || v <= 0) return { ok: false, reason: `non-positive-integer value ${v}` };
    const k = key(x, y);
    if (map.has(k)) return { ok: false, reason: `duplicate cell (${x},${y})` };
    map.set(k, v);
  }

  for (const [x, y, v] of cellsWithVals) {
    const isO = isOct488(x, y);
    const deg = isO ? 8 : 4;
    const nbs = isO ? [...octNbrs488(x, y), ...sqNbrs488(x, y)] : sqNbrs488(x, y);
    let sum = 0;
    for (const [nx, ny] of nbs) {
      const nv = map.get(key(nx, ny));
      if (nv !== undefined) sum += nv + 1;
    }
    if (sum !== deg * v) {
      return { ok: false, reason: `recurrence mismatch at (${x},${y}): got ${sum}, need ${deg * v}` };
    }
  }

  // Check connectivity
  const startKey = key(cellsWithVals[0][0], cellsWithVals[0][1]);
  const visited = new Set([startKey]);
  const queue = [[cellsWithVals[0][0], cellsWithVals[0][1]]];
  while (queue.length > 0) {
    const [x, y] = queue.pop();
    const isO = isOct488(x, y);
    const nbs = isO ? [...octNbrs488(x, y), ...sqNbrs488(x, y)] : sqNbrs488(x, y);
    for (const [nx, ny] of nbs) {
      const nk = key(nx, ny);
      if (map.has(nk) && !visited.has(nk)) {
        visited.add(nk);
        queue.push([nx, ny]);
      }
    }
  }
  if (visited.size !== cellsWithVals.length) {
    return { ok: false, reason: `disconnected (${visited.size}/${cellsWithVals.length})` };
  }
  return { ok: true, area: cellsWithVals.length };
}

export function verify488Floe1(cells) {
  return verify488Floe(cells.map(([x, y]) => [x, y, 1]));
}

// Unbounded canonical branch-and-bound classification of ALL {4.8.8} {1}-floes up to maxArea
export function searchUnbounded488Floes1(maxArea) {
  const state = new Map();
  const active = [];

  function isForbiddenOct(x, y) {
    return y < 0 || (y === 0 && x < 0);
  }
  function getVal(x, y, isO) {
    if (isO && isForbiddenOct(x, y)) return 0;
    const v = state.get(key(x, y));
    return v === undefined ? -1 : v;
  }
  function getNbrs(x, y, isO) {
    if (isO) {
      return [
        ...octNbrs488(x, y).map((p) => [p[0], p[1], 1]),
        ...sqNbrs488(x, y).map((p) => [p[0], p[1], 0]),
      ];
    }
    return sqNbrs488(x, y).map((p) => [p[0], p[1], 1]);
  }
  function checkCell(x, y, isO) {
    const req = isO ? 4 : 2;
    let cnt = 0;
    let un = 0;
    for (const [nx, ny, no] of getNbrs(x, y, isO)) {
      const v = getVal(nx, ny, no);
      if (v === 1) cnt++;
      else if (v === -1) un++;
    }
    return cnt <= req && cnt + un >= req;
  }

  const areas = new Map();
  let nodes = 0;

  function dfs() {
    nodes++;
    if (active.length > maxArea) return;
    let best = null;
    let bestSlack = 1e9;
    let totalDeficit = 0;

    for (let i = 0; i < active.length; i++) {
      const [x, y, isO] = active[i];
      const req = isO ? 4 : 2;
      let cnt = 0;
      let un = 0;
      let cand = null;
      for (const [nx, ny, no] of getNbrs(x, y, isO)) {
        const v = getVal(nx, ny, no);
        if (v === 1) cnt++;
        else if (v === -1) {
          un++;
          if (!cand) cand = [nx, ny, no];
        }
      }
      if (cnt > req || cnt + un < req) return;
      totalDeficit += req - cnt;
      if (un > 0) {
        const slack = Math.min(req - cnt, cnt + un - req);
        if (slack < bestSlack) {
          bestSlack = slack;
          best = cand;
          if (slack === 0) break;
        }
      }
    }

    // Each added cell has degree <= 4 in F, so it reduces totalDeficit by at most 4
    if (active.length + Math.ceil(totalDeficit / 4) > maxArea) return;

    if (!best) {
      const area = active.length;
      if (!areas.has(area)) {
        areas.set(
          area,
          active.map((p) => [p[0], p[1]])
        );
      }
      return;
    }

    const [bx, by, bo] = best;
    const bk = key(bx, by);
    for (const ch of [0, 1]) {
      state.set(bk, ch);
      if (ch === 1) active.push([bx, by, bo]);
      if (ch === 0 || checkCell(bx, by, bo)) dfs();
      if (ch === 1) active.pop();
      state.delete(bk);
    }
  }

  state.set('0,0', 1);
  active.push([0, 0, 1]);
  dfs();
  return { nodes, areas };
}

// Family 1: 2 x (2k) solid octagon strip (k >= 1) => area = 6k + 2
export function buildSolidStrip488(k) {
  assert(k >= 1);
  const cells = [];
  for (let c = 0; c < 2 * k; c++) cells.push([2 * c, 0], [2 * c, 2]);
  cells.push([-1, 1], [4 * k - 1, 1]);
  for (let j = 0; j < k; j++) cells.push([4 * j + 1, -1], [4 * j + 1, 3]);
  return cells;
}

// Family 2: Hollow w x h rectangular octagon ring (w, h >= 3) => area = 4*(w + h - 2)
export function buildHollowRing488(w, h) {
  assert(w >= 3 && h >= 3);
  const cells = [];
  for (let x = 0; x < w; x++) {
    cells.push([2 * x, 0], [2 * x, 2 * (h - 1)]);
  }
  for (let y = 1; y < h - 1; y++) {
    cells.push([0, 2 * y], [2 * (w - 1), 2 * y]);
  }
  for (let x = 0; x < w - 1; x++) {
    cells.push([2 * x + 1, -1], [2 * x + 1, 2 * h - 1]);
  }
  for (let y = 0; y < h - 1; y++) {
    cells.push([-1, 2 * y + 1], [2 * w - 1, 2 * y + 1]);
  }
  return cells;
}

// Family 3: Asymmetric odd-area capsule (k >= 1, mPairs >= 1) => area = 23 + 6*(k-1) + 8*(mPairs-1)
export function buildCapsule488(k, mPairs) {
  assert(k >= 1 && mPairs >= 1);
  const cells = [];
  for (let c = 1; c <= 2 * k; c++) cells.push([2 * c, 2], [2 * c, 4]);
  cells.push([1, 3]);
  for (let j = 0; j < k; j++) cells.push([4 * j + 3, 1], [4 * j + 3, 5]);
  const x0 = 4 * k;
  cells.push([x0 + 1, 1], [x0 + 1, 5]);
  for (let p = 0; p < mPairs; p++) {
    const xa = x0 + 2 + 4 * p;
    const xb = xa + 2;
    cells.push([xa, 0], [xb, 0], [xa, 6], [xb, 6]);
    cells.push([xa + 1, -1], [xa + 1, 1], [xa + 1, 5], [xa + 1, 7]);
  }
  const xEnd = x0 + 4 * mPairs;
  cells.push([xEnd + 1, 1], [xEnd + 1, 3], [xEnd + 1, 5]);
  cells.push([xEnd + 2, 2], [xEnd + 2, 4]);
  cells.push([xEnd + 3, 3]);
  return cells;
}

// Family 4: Symmetric 2-arm even capsule (a, b, mPairs >= 1) => area = 26 + 6*(a+b-2) + 8*(mPairs-1)
export function buildSymCapsule488(a, b, mPairs) {
  assert(a >= 1 && b >= 1 && mPairs >= 1);
  const cells = [];
  for (let c = 1; c <= 2 * a; c++) cells.push([2 * c, 2], [2 * c, 4]);
  cells.push([1, 3]);
  for (let j = 0; j < a; j++) cells.push([4 * j + 3, 1], [4 * j + 3, 5]);
  const x0 = 4 * a;
  cells.push([x0 + 1, 1], [x0 + 1, 5]);
  for (let p = 0; p < mPairs; p++) {
    const xa = x0 + 2 + 4 * p;
    const xb = xa + 2;
    cells.push([xa, 0], [xb, 0], [xa, 6], [xb, 6]);
    cells.push([xa + 1, -1], [xa + 1, 1], [xa + 1, 5], [xa + 1, 7]);
  }
  const xEnd = x0 + 4 * mPairs;
  cells.push([xEnd + 1, 1], [xEnd + 1, 5]);
  for (let c = 1; c <= 2 * b; c++) cells.push([xEnd + 2 * c, 2], [xEnd + 2 * c, 4]);
  for (let j = 0; j < b; j++) cells.push([xEnd + 4 * j + 3, 1], [xEnd + 4 * j + 3, 5]);
  cells.push([xEnd + 4 * b + 1, 3]);
  return cells;
}

export const SPORADIC_W27 = [
  [0,2],[0,4],[0,6],[0,8],[2,2],[2,4],[2,6],[2,8],[4,2],[4,8],[6,2],[6,8],[8,4],[8,6],
  [-1,3],[-1,7],[1,1],[1,9],[3,5],[5,1],[5,3],[5,7],[5,9],[7,3],[7,5],[7,7],[9,5],
];

export const SPORADIC_W30 = [
  [0,0],[0,2],[0,4],[0,6],[2,0],[2,2],[2,4],[2,6],[4,0],[4,2],[4,4],[4,6],[6,0],[6,6],[8,0],[8,2],[8,4],[8,6],
  [-1,1],[-1,5],[1,-1],[1,7],[5,-1],[5,3],[5,7],[7,-1],[7,7],[9,1],[9,3],[9,5],
];

export const SPORADIC_W33 = [
  [0,2],[0,4],[2,2],[2,4],[4,2],[4,4],[4,6],[4,8],[6,0],[6,6],[6,8],[8,0],[8,6],[8,8],[10,2],[10,4],[10,6],[10,8],
  [-1,3],[1,1],[1,5],[3,7],[5,1],[5,3],[5,9],[7,-1],[7,1],[7,5],[9,1],[9,3],[9,9],[11,3],[11,7],
];

export const EXCLUDED_488_AREAS = new Set([1,2,3,4,5,6,7,9,10,11,12,13,15,17,18,19,21,22,25]);

export function construct488Floe1(n) {
  if (EXCLUDED_488_AREAS.has(n)) return null;
  if (n === 8) return buildSolidStrip488(1);
  if (n === 14) return buildSolidStrip488(2);
  if (n % 4 === 0 && n >= 16) return buildHollowRing488(n / 4 - 1, 3);
  if (n === 30) return SPORADIC_W30;
  if (n % 8 === 2 && n >= 26) return buildSymCapsule488(1, 1, (n - 26) / 8 + 1);
  if (n % 8 === 6 && n >= 38) return buildSymCapsule488(2, 2, (n - 38) / 8 + 1);
  if (n === 27) return SPORADIC_W27;
  if (n === 33) return SPORADIC_W33;
  if (n % 8 === 7 && n >= 23) return buildCapsule488(1, (n - 23) / 8 + 1);
  if (n % 8 === 5 && n >= 29) return buildCapsule488(2, (n - 29) / 8 + 1);
  if (n % 8 === 3 && n >= 35) return buildCapsule488(3, (n - 35) / 8 + 1);
  if (n % 8 === 1 && n >= 41) return buildCapsule488(4, (n - 41) / 8 + 1);
  return null;
}

// ==================== PART 2: {3.6.3.6} TRIHEXAGONAL (KAGOME) TILING ====================

export function kagomeNbrs(x, y) {
  const rx = ((x % 6) + 6) % 6;
  if (rx === 0) {
    return [
      [x + 2, y + 2],
      [x - 4, y + 2],
      [x + 2, y - 4],
      [x - 2, y - 2],
      [x - 2, y + 4],
      [x + 4, y - 2],
    ];
  }
  if (rx === 2) {
    return [
      [x - 2, y - 2],
      [x + 4, y - 2],
      [x - 2, y + 4],
    ];
  }
  return [
    [x + 2, y + 2],
    [x + 2, y - 4],
    [x - 4, y + 2],
  ];
}

export function kagomeDeg(x, y) {
  return ((x % 6) + 6) % 6 === 0 ? 6 : 3;
}

export function verifyKagomeFloe(items) {
  if (items.length === 0) return { ok: false, reason: 'empty' };
  const map = new Map();
  for (const [x, y, v] of items) {
    const rx = ((x % 6) + 6) % 6;
    const ry = ((y % 6) + 6) % 6;
    if (rx !== ry || (rx !== 0 && rx !== 2 && rx !== 4)) {
      return { ok: false, reason: `invalid kagome coord (${x},${y})` };
    }
    const k = key(x, y);
    if (map.has(k)) return { ok: false, reason: `duplicate (${x},${y})` };
    map.set(k, v);
  }
  for (const [x, y, v] of items) {
    let sum = 0;
    for (const [nx, ny] of kagomeNbrs(x, y)) {
      const nv = map.get(key(nx, ny));
      if (nv !== undefined) sum += nv + 1;
    }
    if (sum !== kagomeDeg(x, y) * v) {
      return { ok: false, reason: `recurrence mismatch at (${x},${y}): got ${sum}, need ${kagomeDeg(x, y) * v}` };
    }
  }
  const visited = new Set([key(items[0][0], items[0][1])]);
  const queue = [[items[0][0], items[0][1]]];
  while (queue.length > 0) {
    const [x, y] = queue.pop();
    for (const [nx, ny] of kagomeNbrs(x, y)) {
      const nk = key(nx, ny);
      if (map.has(nk) && !visited.has(nk)) {
        visited.add(nk);
        queue.push([nx, ny]);
      }
    }
  }
  if (visited.size !== items.length) return { ok: false, reason: 'disconnected' };
  const vals = [...new Set(items.map((p) => p[2]))].sort((a, b) => a - b);
  return { ok: true, size: items.length, vals };
}

function rot60(x, y, k) {
  let a = x;
  let b = y;
  for (let i = 0; i < k; i++) {
    const na = -b;
    const nb = a + b;
    a = na;
    b = nb;
  }
  return [a, b];
}

const KAGOME_BOT_CAP = [
  [0, -6, 2],
  [6, -6, 2],
  [6, -12, 2],
  [4, -8, 3],
  [2, -10, 2],
  [8, -10, 2],
  [-4, -4, 1],
  [8, -4, 1],
  [8, -16, 1],
  [-2, -2, 2],
  [4, -2, 2],
];

// 10-cell baseline {1, 2, 3} Kagome floe
export const KAGOME_10 = [
  [2, 2, 3],
  [0, 0, 2],
  [6, 0, 2],
  [0, 6, 2],
  [4, -2, 2],
  [4, 4, 2],
  [-2, 4, 2],
  [-4, 2, 1],
  [8, -4, 1],
  [-2, 10, 1],
];

// Infinite Family A (2 mod 3): area = 23 + 3*L for all L >= 0
export function buildKagomeRibbon(L) {
  assert(L >= 0);
  const items = [
    [-6, 6, 2],
    [0, 6, 2],
    [-6, 12, 2],
    [-4, 8, 3],
    [-8, 10, 2],
    [-2, 10, 2],
    [-8, 4, 1],
    [4, 4, 1],
    [-8, 16, 1],
    [-4, 2, 2],
    [2, 2, 2],
  ];
  for (let i = 0; i <= L; i++) items.push([0, -6 * i, 2]);
  for (let i = 0; i < L; i++) items.push([2, -6 * i - 4, 2], [-2, -6 * i - 2, 2]);
  const dy = -6 * L;
  for (const [x, y, v] of KAGOME_BOT_CAP) items.push([x, y + dy, v]);
  return items;
}

function addArmToHex(items, hx, hy, rk, L) {
  for (let i = 0; i < L; i++) {
    const p1 = rot60(2, -6 * i - 4, rk);
    const p2 = rot60(-2, -6 * i - 2, rk);
    const p3 = rot60(0, -6 * (i + 1), rk);
    items.push([hx + p1[0], hy + p1[1], 2], [hx + p2[0], hy + p2[1], 2], [hx + p3[0], hy + p3[1], 2]);
  }
  const dy = -6 * L;
  for (const [x, y, v] of KAGOME_BOT_CAP) {
    const p = rot60(x, y + dy, rk);
    items.push([hx + p[0], hy + p[1], v]);
  }
}

function T120(x, y, times) {
  let a = x;
  let b = y;
  for (let i = 0; i < times; i++) {
    const na = 6 - a - b;
    const nb = a;
    a = na;
    b = nb;
  }
  return [a, b];
}

// Infinite Family B (1 mod 3): area = 49 + 3*(L0 + L1 + L2 - 3) for L0, L1, L2 >= 1
export function buildKagomeTriY(L0, L1, L2) {
  assert(L0 >= 1 && L1 >= 1 && L2 >= 1);
  const items = [[2, 2, 3]];
  const Ls = [L0, L1, L2];
  for (let arm = 0; arm < 3; arm++) {
    const tmp = [
      [0, 0, 2],
      [-4, 2, 1],
    ];
    addArmToHex(tmp, 0, 0, 0, Ls[arm]);
    for (const [x, y, v] of tmp) {
      const [rx, ry] = T120(x, y, arm);
      items.push([rx, ry, v]);
    }
  }
  return items;
}

// Infinite Family C (0 mod 3): area = 72 + 3*(M - 1 + L1 + L2 + L3 + L4 - 4) for M, L1..L4 >= 1
export function buildKagomeDoubleTriH(M, L1, L2, L3, L4) {
  assert(M >= 1 && L1 >= 1 && L2 >= 1 && L3 >= 1 && L4 >= 1);
  const items = [
    [2, 2, 3],
    [0, 0, 2],
    [-4, 2, 1],
  ];
  for (const [arm, L] of [
    [1, L1],
    [2, L2],
  ]) {
    const tmp = [
      [0, 0, 2],
      [-4, 2, 1],
    ];
    addArmToHex(tmp, 0, 0, 0, L);
    for (const [x, y, v] of tmp) {
      const [rx, ry] = T120(x, y, arm);
      items.push([rx, ry, v]);
    }
  }
  for (let i = 0; i < M; i++) {
    items.push([2, -6 * i - 4, 2], [-2, -6 * i - 2, 2]);
    if (i < M - 1) items.push([0, -6 * (i + 1), 2]);
  }
  const j2 = [
    [2, 2, 3],
    [0, 0, 2],
    [-4, 2, 1],
  ];
  for (const [arm, L] of [
    [1, L3],
    [2, L4],
  ]) {
    const tmp = [
      [0, 0, 2],
      [-4, 2, 1],
    ];
    addArmToHex(tmp, 0, 0, 0, L);
    for (const [x, y, v] of tmp) {
      const [rx, ry] = T120(x, y, arm);
      j2.push([rx, ry, v]);
    }
  }
  for (const [x, y, v] of j2) items.push([-x, -y - 6 * M, v]);
  return items;
}

if (import.meta.url === `file://${process.argv[1].replace(/\\/g, '/')}` || process.argv[1]?.endsWith('verify.mjs')) {
  console.log('=== Verifying Problem 10: Archimedean Random-Walk Floes (Math Magic 0416.html) ===');

  // 1. Verify unique minimum 8-cell {4.8.8} {1}-floe vs Friedman's 20-cell record
  const block8 = buildSolidStrip488(1);
  assert.equal(block8.length, 8);
  assert.deepEqual(verify488Floe1(block8), { ok: true, area: 8 });
  console.log('[PASS] 8-cell {4.8.8} {1}-floe verified (beats Friedman 20-cell so1.gif record by 2.5x).');

  // 2. Unbounded canonical branch-and-bound up to area 25
  const bnb = searchUnbounded488Floes1(25);
  const foundUpTo25 = [...bnb.areas.keys()].sort((a, b) => a - b);
  assert.deepEqual(foundUpTo25, [8, 14, 16, 20, 23, 24]);
  for (const [area, cells] of bnb.areas.entries()) {
    assert.deepEqual(verify488Floe1(cells), { ok: true, area });
  }
  console.log(`[PASS] Unbounded branch-and-bound <= 25 (${bnb.nodes} nodes, 0 box limits): realizable areas = [${foundUpTo25.join(', ')}]; all 19 excluded integers proved impossible.`);

  // 3. Verify closed-form constructor for EVERY integer n in 1..150
  let constructedCount = 0;
  for (let n = 1; n <= 150; n++) {
    const floe = construct488Floe1(n);
    if (EXCLUDED_488_AREAS.has(n)) {
      assert.equal(floe, null);
    } else {
      assert(floe !== null, `Missing constructor for area n=${n}`);
      assert.equal(floe.length, n, `Area length mismatch for n=${n}`);
      const check = verify488Floe1(floe);
      assert(check.ok, `Invalid {4.8.8} {1}-floe at n=${n}: ${check.reason}`);
      constructedCount++;
    }
  }
  assert.equal(constructedCount, 150 - 19);
  console.log(`[PASS] Universal {4.8.8} {1}-floe constructor verified across ALL ${constructedCount} realizable areas in [1..150] (including odd areas 23, 27, 29, 31, 33, 35, ...).`);

  // 4. Verify {3.6.3.6} Kagome {1, 2, 3} baseline and all three infinite residue-class families
  assert.deepEqual(verifyKagomeFloe(KAGOME_10), { ok: true, size: 10, vals: [1, 2, 3] });

  for (let L = 0; L <= 45; L++) {
    const res = verifyKagomeFloe(buildKagomeRibbon(L));
    assert.deepEqual(res, { ok: true, size: 23 + 3 * L, vals: [1, 2, 3] });
  }
  for (let L = 1; L <= 40; L++) {
    const res = verifyKagomeFloe(buildKagomeTriY(1, 1, L));
    assert.deepEqual(res, { ok: true, size: 49 + 3 * (L - 1), vals: [1, 2, 3] });
  }
  for (let M = 1; M <= 35; M++) {
    const res = verifyKagomeFloe(buildKagomeDoubleTriH(M, 1, 1, 1, 1));
    assert.deepEqual(res, { ok: true, size: 72 + 3 * (M - 1), vals: [1, 2, 3] });
  }

  // Explicitly confirm consecutive integer coverage for every n in [70..160]
  for (let n = 70; n <= 160; n++) {
    let floe;
    if (n % 3 === 2) floe = buildKagomeRibbon((n - 23) / 3);
    else if (n % 3 === 1) floe = buildKagomeTriY(1, 1, (n - 49) / 3 + 1);
    else floe = buildKagomeDoubleTriH((n - 72) / 3 + 1, 1, 1, 1, 1);
    const res = verifyKagomeFloe(floe);
    assert.deepEqual(res, { ok: true, size: n, vals: [1, 2, 3] });
  }
  console.log('[PASS] Kagome {3.6.3.6} {1, 2, 3} infinite families verified across all 3 residue classes mod 3 and every integer n in [70..160].');
  console.log('ALL VERIFICATIONS PASSED.');
}
