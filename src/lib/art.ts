// Gezeichnete Platzhalter-Illustrationen (SVG), solange keine Fotos da sind.
// Jede Funktion liefert den Inhalt eines <svg viewBox="0 0 200 200">.
import type { ArtType } from '../data/products';

let uid = 0;
const nextId = (p: string) => `${p}${uid++}`;

/** Farbe um a % abdunkeln */
export function shade(hex: string, a: number): string {
  const n = parseInt(hex.slice(1), 16);
  const f = 1 - a / 100;
  const h = (v: number) => Math.round(v * f).toString(16).padStart(2, '0');
  return '#' + h(n >> 16) + h((n >> 8) & 255) + h(n & 255);
}

const f1 = (n: number) => n.toFixed(1);

function necklace(c: string[]) {
  let s = `<ellipse cx="100" cy="182" rx="62" ry="8" fill="#000" opacity=".08"/><path d="M28 30 Q100 205 172 30" fill="none" stroke="${shade(c[1], 30)}" stroke-width="1.5"/>`;
  for (let i = 0; i <= 22; i++) {
    const t = i / 22;
    const x = (1 - t) ** 2 * 28 + 2 * (1 - t) * t * 100 + t * t * 172;
    const y = (1 - t) ** 2 * 30 + 2 * (1 - t) * t * 205 + t * t * 30;
    const col = c[i % 3];
    const r = i % 3 === 2 ? 4.5 : 7;
    s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${col}" stroke="${shade(col, 25)}"/><circle cx="${f1(x - 2)}" cy="${f1(y - 2.5)}" r="${f1(r / 3)}" fill="#fff" opacity=".7"/>`;
  }
  return s + `<path d="M100 128 c-10-10-20 2-10 12 l10 10 10-10 c10-10 0-22-10-12z" fill="${c[0]}" stroke="${shade(c[0], 30)}"/><circle cx="96" cy="131" r="2.5" fill="#fff" opacity=".7"/>`;
}

function bracelet(c: string[]) {
  let back = '';
  let front = '';
  const n = 20;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const x = 100 + 62 * Math.cos(a);
    const y = 108 + 34 * Math.sin(a);
    const z = Math.sin(a);
    const r = 7 + z * 1.5;
    const col = i % 5 === 0 ? c[2] : c[i % 2];
    const bead =
      i % 5 === 0
        ? `<rect x="${f1(x - r)}" y="${f1(y - r)}" width="${f1(2 * r)}" height="${f1(2 * r)}" rx="2" fill="${col}" stroke="${shade(c[0], 20)}"/>`
        : `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${col}" stroke="${shade(col, 25)}"/><circle cx="${f1(x - 2)}" cy="${f1(y - 2.5)}" r="${f1(r / 3)}" fill="#fff" opacity=".65"/>`;
    if (z < 0) back += `<g opacity=".75">${bead}</g>`;
    else front += bead;
  }
  return `<ellipse cx="100" cy="160" rx="70" ry="9" fill="#000" opacity=".08"/>` + back + front;
}

function bag(c: string[]) {
  const id = nextId('knit');
  const body = 'M46 80 H154 L164 166 Q100 180 36 166 Z';
  return `<defs><pattern id="${id}" width="10" height="9" patternUnits="userSpaceOnUse"><path d="M0 1 L5 8 L10 1" fill="none" stroke="${shade(c[0], 18)}" stroke-width="1.6"/></pattern></defs>
  <ellipse cx="100" cy="180" rx="64" ry="8" fill="#000" opacity=".1"/>
  <path d="M68 82 C66 30 134 30 132 82" fill="none" stroke="${c[1]}" stroke-width="9" stroke-linecap="round"/>
  <path d="${body}" fill="${c[0]}"/><path d="${body}" fill="url(#${id})"/>
  <path d="M154 80 L164 166 Q140 172 120 174 L130 80Z" fill="#000" opacity=".08"/>
  <rect x="44" y="76" width="112" height="12" rx="6" fill="${c[1]}"/><circle cx="100" cy="124" r="14" fill="${c[1]}"/><circle cx="100" cy="124" r="6" fill="${c[0]}"/>`;
}

function socks(c: string[]) {
  const id = nextId('sock');
  const sock = 'M70 26 h46 v86 q0 16 -12 26 l-38 30 q-22 14 -34 -4 q-10 -18 8 -30 l30 -22 z';
  let stripes = '';
  for (let y = 26; y < 190; y += 16) stripes += `<rect x="0" y="${y}" width="200" height="8" fill="${c[1]}"/>`;
  return `<defs><clipPath id="${id}"><path d="${sock}"/></clipPath></defs><ellipse cx="100" cy="182" rx="66" ry="8" fill="#000" opacity=".08"/>
  <g transform="translate(46 4) rotate(8 100 100)" opacity=".85"><path d="${sock}" fill="${shade(c[0], 18)}"/></g>
  <path d="${sock}" fill="${c[0]}"/><g clip-path="url(#${id})">${stripes}<rect x="100" y="0" width="30" height="200" fill="#000" opacity=".07"/></g>
  <rect x="68" y="20" width="50" height="16" rx="4" fill="${shade(c[0], 12)}"/><path d="M40 160 q-8 -14 8 -24 l10 14 z" fill="${shade(c[0], 20)}"/>`;
}

function beanie(c: string[]) {
  let rib = '';
  for (let x = 38; x < 164; x += 8) rib += `<line x1="${x}" y1="128" x2="${x}" y2="158" stroke="${shade(c[0], 18)}" stroke-width="2"/>`;
  let dots = '';
  for (let i = 0; i < 14; i++) {
    const a = i * 2.4;
    const r = 4 + (i % 4) * 3;
    dots += `<circle cx="${f1(100 + r * Math.cos(a))}" cy="${f1(46 + r * Math.sin(a))}" r="2" fill="${shade(c[1], 15)}"/>`;
  }
  return `<ellipse cx="100" cy="168" rx="72" ry="8" fill="#000" opacity=".1"/><path d="M40 132 Q38 60 100 58 Q162 60 160 132 Z" fill="${c[0]}"/><path d="M118 60 Q160 66 160 132 H130 Q132 80 118 60Z" fill="#000" opacity=".08"/>
  <path d="M60 120 Q60 84 92 72" fill="none" stroke="#fff" stroke-width="4" opacity=".25" stroke-linecap="round"/><rect x="34" y="124" width="132" height="38" rx="10" fill="${shade(c[0], 6)}"/>${rib}<circle cx="100" cy="46" r="20" fill="${c[1]}"/>${dots}`;
}

export function yarn(c: string[]) {
  const id = nextId('yarn');
  let l = '';
  for (let i = 0; i < 9; i++)
    l += `<path d="M${30 + i * 8} ${170 - i * 14} Q100 ${40 + i * 6} ${170 - i * 4} ${80 + i * 10}" fill="none" stroke="${shade(c[0], 12 + (i % 3) * 6)}" stroke-width="3"/>`;
  return `<defs><clipPath id="${id}"><circle cx="100" cy="110" r="70"/></clipPath></defs><ellipse cx="100" cy="182" rx="62" ry="8" fill="#000" opacity=".1"/><circle cx="100" cy="110" r="70" fill="${c[0]}"/><g clip-path="url(#${id})">${l}</g><path d="M160 150 q40 20 30 40" fill="none" stroke="${c[0]}" stroke-width="4"/><circle cx="76" cy="82" r="14" fill="#fff" opacity=".18"/>`;
}

export const ART: Record<ArtType, (c: string[]) => string> = { necklace, bracelet, bag, socks, beanie };
