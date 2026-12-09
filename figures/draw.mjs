import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildSolidStrip488, buildCapsule488, buildKagomeRibbon, isOct488, kagomeDeg } from '../verify.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outPath = path.join(__dirname, 'diagram.svg');

function octPolygon(cx, cy, r) {
  const pts = [];
  for (let i = 0; i < 8; i++) {
    const ang = (Math.PI / 8) + (i * Math.PI) / 4;
    pts.push(`${(cx + r * Math.cos(ang)).toFixed(1)},${(cy + r * Math.sin(ang)).toFixed(1)}`);
  }
  return pts.join(' ');
}

function sqPolygon(cx, cy, r) {
  const pts = [];
  for (let i = 0; i < 4; i++) {
    const ang = i * (Math.PI / 2);
    pts.push(`${(cx + r * Math.cos(ang)).toFixed(1)},${(cy + r * Math.sin(ang)).toFixed(1)}`);
  }
  return pts.join(' ');
}

function render488(cells, ox, oy, scale) {
  let out = '';
  for (const [x, y] of cells) {
    const cx = ox + x * scale;
    const cy = oy - y * scale;
    if (isOct488(x, y)) {
      out += `<polygon points="${octPolygon(cx, cy, scale * 1.08)}" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.5"/>\n`;
      out += `<text x="${cx.toFixed(1)}" y="${(cy + 4).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">1</text>\n`;
    } else {
      out += `<polygon points="${sqPolygon(cx, cy, scale * 0.62)}" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>\n`;
      out += `<text x="${cx.toFixed(1)}" y="${(cy + 3.5).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#92400e">1</text>\n`;
    }
  }
  return out;
}

function renderKagome(items, ox, oy, scale) {
  // Embed axial coords (x, y) into Euclidean 2D: e1 = (1, 0), e2 = (1/2, sqrt(3)/2)
  const s3 = Math.sqrt(3) / 2;
  let out = '';
  for (const [x, y, v] of items) {
    const ex = ox + (x + 0.5 * y) * scale;
    const ey = oy - s3 * y * scale;
    const isH = kagomeDeg(x, y) === 6;
    const fill = v === 3 ? '#fee2e2' : v === 2 ? '#dbeafe' : '#dcfce7';
    const stroke = v === 3 ? '#dc2626' : v === 2 ? '#2563eb' : '#16a34a';
    const textCol = v === 3 ? '#991b1b' : v === 2 ? '#1e3a8a' : '#166534';
    const rad = isH ? scale * 2.1 : scale * 1.25;
    out += `<circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="${rad.toFixed(1)}" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>\n`;
    out += `<text x="${ex.toFixed(1)}" y="${(ey + 3.8).toFixed(1)}" text-anchor="middle" font-size="${isH ? 10.5 : 9}" font-weight="700" fill="${textCol}">${v}</text>\n`;
  }
  return out;
}

const fig8 = render488(buildSolidStrip488(1), 115, 225, 24);
const fig23 = render488(buildCapsule488(1, 1), 295, 260, 15.5);
const figKagome23 = renderKagome(buildKagomeRibbon(0), 750, 215, 6.2);

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 430" width="940" height="430" font-family="system-ui, -apple-system, Segoe UI, sans-serif">
  <rect width="940" height="430" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>

  <text x="470" y="31" text-anchor="middle" font-size="17.5" font-weight="700" fill="#0f172a">
    Archimedean Random-Walk Floes (Math Magic April 2016, 0416.html)
  </text>
  <text x="470" y="50" text-anchor="middle" font-size="12" fill="#475569">
    Expected survival recurrence: E(v) = (1 / deg(v)) * sum_{u ~ v, u in F} (1 + E(u)) in Z_{&gt;0}
  </text>

  <!-- Panel 1: 8-cell minimum -->
  <rect x="24" y="68" width="225" height="282" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
  <text x="136" y="90" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Unique {4.8.8} Minimum (n = 8)</text>
  <text x="136" y="107" text-anchor="middle" font-size="11" fill="#475569">Beats Friedman's 20-cell record</text>
  ${fig8}
  <text x="136" y="330" text-anchor="middle" font-size="11" fill="#334155">4 octagons (deg 4) + 4 squares (deg 2)</text>

  <!-- Panel 2: 23-cell smallest odd {1}-floe -->
  <rect x="263" y="68" width="318" height="282" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
  <text x="422" y="90" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Smallest Odd {4.8.8} {1}-Floe (n = 23)</text>
  <text x="422" y="107" text-anchor="middle" font-size="11" fill="#475569">Capsule(k=1, m=1): generates 23 + 6s + 8t</text>
  ${fig23}
  <text x="422" y="330" text-anchor="middle" font-size="11" fill="#334155">10 octagons + 13 squares (|F| = 3|O| - |E(G_O)| = 23)</text>

  <!-- Panel 3: 23-cell Kagome {1,2,3} ribbon seed -->
  <rect x="595" y="68" width="321" height="282" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
  <text x="755" y="90" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Kagome {3.6.3.6} {1,2,3} Seed (n = 23)</text>
  <text x="755" y="107" text-anchor="middle" font-size="11" fill="#475569">KagomeRibbon(0): resolves "10, 30, ?"</text>
  ${figKagome23}
  <text x="755" y="330" text-anchor="middle" font-size="11" fill="#334155">Ribbon (23+3L), TriY (49+3L), DoubleTriH (72+3M)</text>

  <!-- Footer -->
  <rect x="24" y="364" width="892" height="48" rx="8" fill="#f1f5f9" stroke="#cbd5e1"/>
  <text x="470" y="383" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">
    Exact {4.8.8} {1}-Floe Area Spectrum: A_{1}({4.8.8}) = {8, 14, 16, 20, 23, 24} U {n in Z : n &gt;= 26}  (19 excluded integers proved impossible)
  </text>
  <text x="470" y="401" text-anchor="middle" font-size="11.5" fill="#334155">
    Kagome {3.6.3.6} {1, 2, 3} Floes: All three residue classes mod 3 realized infinitely often (every integer n &gt;= 70).
  </text>
</svg>
`;

fs.writeFileSync(outPath, svg, 'utf8');
console.log(`Generated ${outPath}`);
