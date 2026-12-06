# Merasya Shop

Onlineshop für handgemachten Perlenschmuck, gehäkelte Taschen, gestrickte Socken und Mützen.

**Stack:** React 18 · Vite · TypeScript · React Router · Stripe Checkout · Vercel (Serverless API)

**Design:** Strand-Look in Meeresblau, Sand und Koralle. Schriften Fraunces + Nunito, lokal eingebunden (keine Verbindung zu Google, DSGVO-freundlich).

---

## 1. Lokal starten

Voraussetzung: Node.js 20 oder neuer.

```bash
npm install
cp .env.example .env      # Windows: copy .env.example .env
npm run dev
```

- Shop: http://localhost:5173
- API (Stripe): http://localhost:4242 (Vite leitet `/api` automatisch dorthin weiter)

Ohne Stripe-Key läuft alles außer „Sicher bezahlen“. Dort erscheint dann der Hinweis, dass der Key fehlt.

## 2. Stripe einrichten (Testmodus)

1. Konto anlegen auf https://dashboard.stripe.com/register
2. Oben rechts **Testmodus** aktivieren.
3. **Entwickler → API-Schlüssel** → „Geheimer Schlüssel“ (`sk_test_…`) kopieren.
4. In `.env` eintragen: `STRIPE_SECRET_KEY=sk_test_…`
5. `npm run dev` neu starten.
6. Etwas in den Korb legen → „Sicher bezahlen“ → Testkarte `4242 4242 4242 4242`, beliebiges zukünftiges Datum, beliebige Prüfziffer.

Zahlungsarten (PayPal, Klarna, Apple Pay …) schaltest du im Dashboard unter **Einstellungen → Zahlungsmethoden** ein. Der Code muss dafür nicht geändert werden.

Bestellungen siehst du im Dashboard unter **Zahlungen**. Dort stehen auch Lieferadresse und das Feld „Wunsch“ (z. B. Name fürs Armband).

**AGB-Häkchen an der Kasse:** Im Dashboard unter **Einstellungen → Öffentliche Details** die URL zu deinen AGB eintragen, dann in `.env` `STRIPE_TERMS_CONSENT=true` setzen.

## 3. Eigene Produkte und Fotos

Alle Produkte stehen in **`src/data/products.ts`**. Preise sind in **Cent** (`2400` = 24,00 €).

```ts
{
  id: 13,                         // eindeutige Zahl
  slug: 'kette-mohnblume',        // wird zur URL: /produkt/kette-mohnblume
  category: 'schmuck',            // schmuck | taschen | socken | muetzen
  art: 'necklace',                // Ersatz-Illustration ohne Foto
  name: 'Kette „Mohnblume“',
  price: 2600,
  colors: ['#d9416b', '#2a1420', '#ffffff'],
  material: 'Glasperlen',
  size: '45 cm',
  care: 'Nicht ins Wasser',
  stock: 2,                       // 0 = „Auf Bestellung“
  description: 'Rote Glasperlen …',
  images: ['/images/kette-mohnblume-1.jpg', '/images/kette-mohnblume-2.jpg'],
},
```

Fotos legst du in **`public/images/`** ab (quadratisch, ca. 1200 × 1200 px, JPG/WebP, unter 300 KB). Fehlt ein Foto, zeigt der Shop automatisch die Illustration. Mehrere Bilder pro Produkt werden auf der Produktseite als Galerie angezeigt.

Die Produktliste wird **auch vom Server** gelesen. Der Preis, den Stripe abbucht, kommt also immer aus dieser Datei, nicht aus dem Browser. Niemand kann den Preis manipulieren.

## 4. Online stellen (Vercel, kostenlos)

1. Projekt auf GitHub pushen:
   ```bash
   git init && git add . && git commit -m "Merasya Shop"
   git remote add origin https://github.com/Asya030/merasya-shop.git
   git push -u origin main
   ```
2. Auf https://vercel.com mit GitHub anmelden → **Add New → Project** → `merasya-shop` importieren.
3. Unter **Environment Variables** eintragen:
   - `STRIPE_SECRET_KEY` (erst `sk_test_…`, für echte Verkäufe später `sk_live_…`)
   - `SITE_URL` = deine Adresse, z. B. `https://merasya.vercel.app` oder `https://merasya.de`
   - optional `VITE_CONTACT_EMAIL`, `VITE_INSTAGRAM`, `VITE_TIKTOK`, `VITE_FORMSPREE_ID`, `VITE_PRICE_NOTE`
4. **Deploy**. Bei jedem `git push` wird automatisch neu veröffentlicht.
5. Eigene Domain: in Vercel unter **Settings → Domains** hinzufügen.

`api/checkout.ts` wird von Vercel automatisch als Serverless-Funktion erkannt. GitHub Pages funktioniert **nicht**, weil es keinen Server für Stripe hat.

## 5. Wunschstück-Formular

Ohne Einrichtung bekommt die Kundin einen fertigen Text zum Kopieren und einen Mail-Link.
Damit Anfragen direkt in deinem Postfach landen: kostenloses Formular auf https://formspree.io anlegen und die ID (z. B. `xyzabcd`) als `VITE_FORMSPREE_ID` eintragen.

## 6. Vor dem echten Verkauf (Checkliste)

- [ ] Gewerbe anmelden (Bezirksamt), Steuerfrage klären: Kleinunternehmerregelung (§ 19 UStG) ja/nein → `VITE_PRICE_NOTE` anpassen
- [ ] Impressum, Datenschutz, AGB, Widerrufsbelehrung ausfüllen (`src/pages/Legal.tsx`, alles in [Klammern]) und prüfen lassen
- [ ] Stripe-Konto verifizieren und auf Live-Key umstellen
- [ ] Eigene Fotos, Texte und Preise eintragen, Beispielprodukte löschen
- [ ] Test-Bestellung im Testmodus komplett durchspielen

## 7. Projektstruktur

```
api/checkout.ts          Vercel-Funktion: erstellt Stripe-Checkout-Session
server/checkout.ts       Gemeinsame Checkout-Logik (Validierung, Preise, Versand)
server/dev.ts            Lokaler Express-Server für npm run dev
src/data/products.ts     Produkte, Kategorien, Versandkosten
src/context/CartContext  Warenkorb (wird im Browser gespeichert)
src/components/          Header, Footer, Warenkorb, Produktkarte, Formulare …
src/pages/               Startseite, Shop, Produkt, Über mich, Wunschstück, Danke, Rechtliches
src/lib/art.ts           SVG-Illustrationen als Foto-Ersatz
src/styles.css           Farben, Schriften, Layout (oben in :root zentral anpassbar)
src/components/HeroArt   Strandszene auf der Startseite
src/components/Wave      Wellen-Übergänge zwischen Abschnitten
```

## Ideen für später

- **Lagerbestand automatisch reduzieren:** Stripe-Webhook `checkout.session.completed` + Datenbank (z. B. Supabase)
- **Bestell-Mail an dich:** im Stripe-Dashboard unter Einstellungen → E-Mail-Benachrichtigungen aktivieren
- **Gutscheincodes:** in `server/checkout.ts` `allow_promotion_codes: true` setzen und Codes im Dashboard anlegen
