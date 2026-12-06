import { useMemo } from 'react';
import { ART } from '../lib/art';

/** Strandszene für die Startseite: Himmel, Sonne, Meer, Sand – darauf Tasche, Kette, Mütze, Socken, Muscheln */
export default function HeroArt() {
  const html = useMemo(() => {
    // Sandkörner mit festem Zufall, damit es bei jedem Laden gleich aussieht
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    let grains = '';
    for (let i = 0; i < 140; i++) {
      grains += `<circle cx="${(rnd() * 1200).toFixed(0)}" cy="${(350 + rnd() * 90).toFixed(0)}" r="${(0.8 + rnd() * 1.6).toFixed(1)}" fill="#c9a46a" opacity="${(0.25 + rnd() * 0.4).toFixed(2)}"/>`;
    }
    const shell = (x: number, y: number, s: number, c: string, rot: number) => {
      let ribs = '';
      for (let i = -3; i <= 3; i++) ribs += `<path d="M0 0 L${i * 7} -30" stroke="#fff" stroke-width="1.6" opacity=".55"/>`;
      return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><ellipse cx="0" cy="4" rx="26" ry="5" fill="#000" opacity=".08"/><path d="M-26 -6 Q-28 -40 0 -40 Q28 -40 26 -6 Q14 2 0 0 Q-14 2 -26 -6Z" fill="${c}"/>${ribs}<path d="M-8 0 h16 l-3 6 h-10z" fill="${c}"/></g>`;
    };
    const star = (x: number, y: number, s: number, rot: number) => {
      let pts = '';
      for (let i = 0; i < 10; i++) {
        const r = i % 2 ? 11 : 30;
        const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
        pts += `${(r * Math.cos(a)).toFixed(1)},${(r * Math.sin(a)).toFixed(1)} `;
      }
      return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><polygon points="${pts}" fill="#ff7a59" stroke="#e0603f" stroke-width="3" stroke-linejoin="round"/><circle cx="0" cy="0" r="3" fill="#fff" opacity=".5"/><circle cx="0" cy="-16" r="2" fill="#fff" opacity=".5"/><circle cx="14" cy="-4" r="2" fill="#fff" opacity=".5"/></g>`;
    };
    const gull = (x: number, y: number, s: number) =>
      `<path transform="translate(${x} ${y}) scale(${s})" d="M-20 0 Q-10 -12 0 0 Q10 -12 20 0" fill="none" stroke="#0b2e4f" stroke-width="3" stroke-linecap="round" opacity=".55"/>`;

    return `
<defs>
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--bg)"/><stop offset=".45" style="stop-color:var(--sky)"/><stop offset="1" style="stop-color:var(--sky2)"/></linearGradient>
  <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a4d8c"/><stop offset="1" stop-color="#1b7fb8"/></linearGradient>
  <linearGradient id="sandg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6e4c2"/><stop offset=".6" stop-color="#ecd2a3"/><stop offset="1" style="stop-color:var(--sand)"/></linearGradient>
  <radialGradient id="glow"><stop offset="0" style="stop-color:var(--glow)" stop-opacity=".9"/><stop offset="1" style="stop-color:var(--glow)" stop-opacity="0"/></radialGradient>
</defs>
<rect width="1200" height="440" fill="url(#sky)"/>
<circle cx="980" cy="90" r="120" fill="url(#glow)"/>
<circle cx="980" cy="90" r="52" style="fill:var(--sunfill)"/>
<circle cx="966" cy="76" r="18" fill="#fff" opacity=".25"/>
${gull(250, 70, 1)}${gull(300, 95, 0.7)}${gull(780, 60, 0.8)}
<rect y="190" width="1200" height="160" fill="url(#sea)"/>
<g class="swell"><path d="M-60 214 q40 -14 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 V240 H-60Z" fill="#2a8fc6" opacity=".7"/></g>
<g class="swell b"><path d="M-60 258 q50 -16 100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 V290 H-60Z" fill="#4fb3dc" opacity=".75"/></g>
<g class="swell"><path d="M-60 300 q60 -18 120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 V340 H-60Z" fill="#7fd0e6"/></g>
<path d="M0 330 C 200 300 420 345 640 322 S 1020 300 1200 325 V440 H0Z" fill="#ffffff" opacity=".85"/>
<path d="M0 342 C 220 318 420 356 650 334 S 1010 314 1200 338 V440 H0Z" fill="url(#sandg)"/>
${grains}
<g transform="translate(60 214) scale(1.15)">${ART.bag(['#f0cf94', '#9a6532'])}</g>
<g transform="translate(330 168) scale(1.25)">${ART.necklace(['#0a4d8c', '#7fd0e6', '#ffffff'])}</g>
<g transform="translate(640 210) scale(1.1)">${ART.beanie(['#ff7a59', '#fff4ea'])}</g>
<g transform="translate(900 222) scale(1.05)">${ART.socks(['#ffffff', '#1b7fb8'])}</g>
${shell(300, 410, 0.9, '#ffc3b0', -12)}${shell(1130, 400, 0.75, '#f7dcc0', 18)}${star(590, 408, 0.8, 14)}${star(30, 420, 0.55, -20)}
`;
  }, []);

  return (
    <svg
      viewBox="0 0 1200 440"
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label="Strand mit Meer und Sonne, im Sand liegen eine Häkeltasche, eine Perlenkette, eine Mütze, Socken und Muscheln"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
