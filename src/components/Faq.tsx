import { euro } from '../lib/format';
import { FREE_SHIPPING_FROM_CENTS, SHIPPING_CENTS } from '../data/products';

const ITEMS: [string, string][] = [
  ['Wie viel kostet der Versand?', `Innerhalb Deutschlands ${euro(SHIPPING_CENTS)}, ab ${euro(FREE_SHIPPING_FROM_CENTS)} Bestellwert versandkostenfrei.`],
  ['Wie lange dauert die Lieferung?', 'Vorrätige Stücke verschicke ich innerhalb von 2–4 Werktagen. Stücke „auf Bestellung“ fertige ich in 1–3 Wochen an.'],
  ['Wie kann ich bezahlen?', 'Sicher über Stripe: Kreditkarte, Apple Pay, Google Pay, PayPal, Klarna und weitere.'],
  ['Wie pflege ich Gestricktes und Gehäkeltes?', 'Am besten im Wollwaschgang bei 30 °C oder von Hand, liegend trocknen. Die genaue Angabe steht bei jedem Produkt.'],
  ['Werden die Perlenketten nass?', 'Edelstahlteile vertragen Wasser, Holz- und Glasperlen lieber nicht. Vor dem Duschen oder Schwimmen ablegen.'],
  ['Kann ich etwas zurückgeben?', 'Fertige Stücke kannst du innerhalb von 14 Tagen widerrufen. Nach deinen Wünschen angefertigte Stücke (z. B. Namensarmbänder) sind vom Widerruf ausgeschlossen.'],
];

export default function Faq() {
  return (
    <section className="band faq tint">
      <div className="in faq-grid">
        <h2>Häufige Fragen</h2>
        <div>
          {ITEMS.map(([q, a], i) => (
            <details key={q} open={i === 0}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
