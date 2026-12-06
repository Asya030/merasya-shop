import type { ReactNode } from 'react';
import { CONTACT_EMAIL, PRICE_NOTE } from '../config';
import { euro } from '../lib/format';
import { FREE_SHIPPING_FROM_CENTS, SHIPPING_CENTS } from '../data/products';

/*
 * VORLAGEN – keine Rechtsberatung.
 * Alles in [eckigen Klammern] musst du ausfüllen. Lass die Texte vor dem Livegang prüfen,
 * z. B. mit einem Generator (eRecht24, IT-Recht Kanzlei, Händlerbund) oder einer Anwältin.
 */

export type LegalKind = 'impressum' | 'datenschutz' | 'agb' | 'widerruf' | 'versand';

const Note = () => (
  <p className="notice">Vorlage: Bitte alle Angaben in [eckigen Klammern] ergänzen und rechtlich prüfen lassen, bevor der Shop online geht.</p>
);

const PAGES: Record<LegalKind, { title: string; body: ReactNode }> = {
  impressum: {
    title: 'Impressum',
    body: (
      <>
        <h2>Angaben gemäß § 5 DDG</h2>
        <p>[Vor- und Nachname]<br />Merasya<br />[Straße Hausnummer]<br />[PLZ] Berlin</p>
        <h2>Kontakt</h2>
        <p>E-Mail: {CONTACT_EMAIL}<br />Telefon: [Telefonnummer]</p>
        <h2>Umsatzsteuer</h2>
        <p>[Als Kleinunternehmerin gem. § 19 UStG wird keine Umsatzsteuer ausgewiesen. ODER: Umsatzsteuer-ID gem. § 27a UStG: DE…]</p>
        <h2>Verbraucherstreitbeilegung</h2>
        <p>Ich bin nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
      </>
    ),
  },
  datenschutz: {
    title: 'Datenschutzerklärung',
    body: (
      <>
        <h2>Verantwortliche</h2>
        <p>[Vor- und Nachname], [Adresse], {CONTACT_EMAIL}</p>
        <h2>Hosting</h2>
        <p>Diese Website wird bei [Vercel Inc. / anderer Anbieter] gehostet. Beim Aufruf werden technisch notwendige Daten (z. B. IP-Adresse, Zeitpunkt) in Server-Logs verarbeitet (Art. 6 Abs. 1 lit. f DSGVO).</p>
        <h2>Bestellung und Zahlung</h2>
        <p>Zur Abwicklung deiner Bestellung werden Name, Adresse, E-Mail und Bestelldaten verarbeitet (Art. 6 Abs. 1 lit. b DSGVO). Die Zahlung erfolgt über Stripe Payments Europe Ltd., Dublin, Irland. Stripe verarbeitet deine Zahlungsdaten in eigener Verantwortung, siehe stripe.com/de/privacy.</p>
        <h2>Warenkorb</h2>
        <p>Dein Warenkorb wird nur lokal in deinem Browser gespeichert (localStorage). Es werden keine Tracking-Cookies gesetzt.</p>
        <h2>Schriftarten</h2>
        <p>Die Schriften sind lokal auf diesem Server gespeichert. Es wird keine Verbindung zu Google oder anderen Schriftanbietern aufgebaut.</p>
        <h2>Wunschstück-Formular</h2>
        <p>[Wenn Formspree genutzt wird: Die Angaben werden über Formspree Inc., USA, an mich übermittelt.]</p>
        <h2>Deine Rechte</h2>
        <p>Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit und Widerspruch sowie auf Beschwerde bei einer Aufsichtsbehörde (in Berlin: Berliner Beauftragte für Datenschutz und Informationsfreiheit).</p>
      </>
    ),
  },
  agb: {
    title: 'Allgemeine Geschäftsbedingungen',
    body: (
      <>
        <h2>1. Geltungsbereich</h2>
        <p>Diese AGB gelten für alle Bestellungen über den Onlineshop Merasya von [Vor- und Nachname], [Adresse].</p>
        <h2>2. Vertragsschluss</h2>
        <p>Die Darstellung der Produkte ist kein bindendes Angebot. Mit Klick auf „Bezahlen“ gibst du eine verbindliche Bestellung ab. Der Vertrag kommt mit der Bestellbestätigung per E-Mail zustande.</p>
        <h2>3. Preise und Versand</h2>
        <p>Alle Preise sind Endpreise ({PRICE_NOTE}). Versandkosten: {euro(SHIPPING_CENTS)} innerhalb Deutschlands, ab {euro(FREE_SHIPPING_FROM_CENTS)} kostenlos.</p>
        <h2>4. Zahlung</h2>
        <p>Die Zahlung erfolgt über Stripe mit den dort angebotenen Zahlungsarten.</p>
        <h2>5. Handgemachte Ware</h2>
        <p>Alle Produkte sind Handarbeit. Kleine Abweichungen in Farbe, Form und Maß sind kein Mangel, sondern machen jedes Stück einzigartig.</p>
        <h2>6. Gewährleistung</h2>
        <p>Es gilt das gesetzliche Mängelhaftungsrecht.</p>
      </>
    ),
  },
  widerruf: {
    title: 'Widerrufsbelehrung',
    body: (
      <>
        <h2>Widerrufsrecht</h2>
        <p>Du hast das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen. Die Frist beginnt an dem Tag, an dem du die Ware erhalten hast.</p>
        <p>Um dein Widerrufsrecht auszuüben, musst du mich ([Vor- und Nachname], [Adresse], {CONTACT_EMAIL}) mittels einer eindeutigen Erklärung (z. B. E-Mail) informieren.</p>
        <h2>Folgen des Widerrufs</h2>
        <p>Ich erstatte alle Zahlungen einschließlich der Standard-Versandkosten spätestens binnen vierzehn Tagen nach Eingang des Widerrufs. [Die Kosten der Rücksendung trägst du.]</p>
        <h2>Ausschluss</h2>
        <p>Das Widerrufsrecht besteht nicht bei Waren, die nach Kundenspezifikation angefertigt oder eindeutig auf persönliche Bedürfnisse zugeschnitten sind (z. B. Namensarmbänder, Wunschstücke), § 312g Abs. 2 Nr. 1 BGB.</p>
        <h2>Muster-Widerrufsformular</h2>
        <p>[Muster-Widerrufsformular nach Anlage 2 zu Art. 246a § 1 EGBGB hier einfügen.]</p>
      </>
    ),
  },
  versand: {
    title: 'Versand und Zahlung',
    body: (
      <>
        <h2>Versand</h2>
        <p>Versand innerhalb Deutschlands mit [DHL] für {euro(SHIPPING_CENTS)}. Ab {euro(FREE_SHIPPING_FROM_CENTS)} Bestellwert ist der Versand kostenlos.</p>
        <p>Vorrätige Stücke verschicke ich innerhalb von 2–4 Werktagen. Stücke „auf Bestellung“ werden in 1–3 Wochen angefertigt.</p>
        <h2>Zahlung</h2>
        <p>Sicher über Stripe: Kreditkarte, Apple Pay, Google Pay sowie [PayPal, Klarna], je nachdem, was im Stripe-Dashboard aktiviert ist.</p>
      </>
    ),
  },
};

export default function Legal({ kind }: { kind: LegalKind }) {
  const page = PAGES[kind];
  return (
    <section className="band page">
      <div className="in narrow legal">
        <h1>{page.title}</h1>
        <Note />
        {page.body}
      </div>
    </section>
  );
}
