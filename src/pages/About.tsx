import { useMemo } from 'react';
import { yarn } from '../lib/art';

export default function About() {
  const art = useMemo(
    () =>
      `<circle cx="200" cy="200" r="190" style="fill:var(--foam)"/>` +
      `<g transform="translate(40 40) scale(1.6)">${yarn(['#7fd0e6'])}</g>` +
      `<line x1="70" y1="70" x2="250" y2="320" style="stroke:var(--sea)" stroke-width="7" stroke-linecap="round"/><circle cx="70" cy="70" r="7" style="fill:var(--sea)"/>` +
      [0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<circle cx="${250 + i * 16}" cy="${330 - i * 18 + (i % 2) * 8}" r="9" fill="${['#0a4d8c', '#7fd0e6', '#ff7a59', '#ffffff'][i % 4]}" stroke="#0b2e4f" stroke-opacity=".15"/>`).join(''),
    [],
  );

  return (
    <section className="band page">
      <div className="in about">
        <div>
          <h1>Hinter Merasya</h1>
          <p className="lead">
            Merasya ist mein kleines Label aus Berlin. Ich fädle Ketten und Armbänder aus Glas-, Holz- und Edelstahlperlen
            und stricke und häkle Taschen, Socken und Mützen. Alles entsteht in Handarbeit, deshalb ist jedes Stück ein bisschen anders.
          </p>
          <div className="steps">
            <div>
              <h3>Ausgesucht</h3>
              <p>Weiche Wolle, Baumwolle und Perlen, die lange schön bleiben.</p>
            </div>
            <div>
              <h3>Handgemacht</h3>
              <p>Masche für Masche, Perle für Perle, ohne Maschine.</p>
            </div>
            <div>
              <h3>Liebevoll verpackt</h3>
              <p>In Seidenpapier, bereit zum Verschenken.</p>
            </div>
          </div>
        </div>
        <svg className="about-art" viewBox="0 0 400 400" role="img" aria-label="Wollknäuel mit Häkelnadel und Perlen" dangerouslySetInnerHTML={{ __html: art }} />
      </div>
    </section>
  );
}
