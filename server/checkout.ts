// Erstellt eine Stripe-Checkout-Session.
// WICHTIG: Preise kommen IMMER aus der Produktliste auf dem Server, nie vom Browser.
// So kann niemand im Browser den Preis manipulieren.
import Stripe from 'stripe';
import {
  findProduct,
  FREE_SHIPPING_FROM_CENTS,
  MAX_QTY_PER_ITEM,
  SHIPPING_CENTS,
} from '../src/data/products.js';

export class CheckoutError extends Error {
  constructor(message: string, public status = 400) {
    super(message);
  }
}

let stripe: Stripe | null = null;
function getStripe(): Stripe {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key || key === 'sk_test_xxx') {
    throw new CheckoutError('STRIPE_SECRET_KEY fehlt in der .env-Datei (siehe README).', 500);
  }
  return (stripe ??= new Stripe(key));
}

interface CartItem { id: number; qty: number }

function parseItems(body: unknown): CartItem[] {
  const items = (body as { items?: unknown })?.items;
  if (!Array.isArray(items) || items.length === 0 || items.length > 30) {
    throw new CheckoutError('Der Warenkorb ist leer oder ungültig.');
  }
  return items.map((raw) => {
    const id = Number((raw as CartItem).id);
    const qty = Number((raw as CartItem).qty);
    if (!Number.isInteger(id) || !findProduct(id)) throw new CheckoutError(`Unbekanntes Produkt (${id}).`);
    if (!Number.isInteger(qty) || qty < 1 || qty > MAX_QTY_PER_ITEM) throw new CheckoutError('Ungültige Menge.');
    return { id, qty };
  });
}

export async function createCheckoutSession(body: unknown, siteUrl: string): Promise<string> {
  const items = parseItems(body);
  const isPublicHttps = siteUrl.startsWith('https://');

  let subtotal = 0;
  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = items.map(({ id, qty }) => {
    const p = findProduct(id)!;
    subtotal += p.price * qty;
    return {
      quantity: qty,
      price_data: {
        currency: 'eur',
        unit_amount: p.price,
        product_data: {
          name: p.name,
          description: p.stock > 0 ? p.material : `${p.material} · wird nach Bestellung angefertigt`,
          // Stripe braucht öffentliche https-URLs für Bilder, lokal lassen wir sie weg
          ...(isPublicHttps && p.images[0] ? { images: [siteUrl + p.images[0]] } : {}),
          metadata: { product_id: String(p.id), slug: p.slug },
        },
      },
    };
  });

  const freeShipping = subtotal >= FREE_SHIPPING_FROM_CENTS;
  const hasMadeToOrder = items.some(({ id }) => findProduct(id)!.stock <= 0);

  const session = await getStripe().checkout.sessions.create({
    mode: 'payment',
    locale: 'de',
    line_items: lineItems,
    shipping_address_collection: { allowed_countries: ['DE'] },
    shipping_options: [
      {
        shipping_rate_data: {
          type: 'fixed_amount',
          display_name: freeShipping ? 'Kostenloser Versand' : 'Standardversand',
          fixed_amount: { amount: freeShipping ? 0 : SHIPPING_CENTS, currency: 'eur' },
          delivery_estimate: {
            minimum: { unit: 'business_day', value: 2 },
            maximum: { unit: 'business_day', value: hasMadeToOrder ? 20 : 5 },
          },
        },
      },
    ],
    custom_fields: [
      {
        key: 'wunsch',
        label: { type: 'custom', custom: 'Wunsch (z. B. Name fürs Armband)' },
        type: 'text',
        optional: !hasMadeToOrder,
      },
    ],
    // AGB-Häkchen an der Kasse. Voraussetzung: Im Stripe-Dashboard unter
    // Einstellungen > Öffentliche Details ist eine AGB-URL hinterlegt. Dann STRIPE_TERMS_CONSENT=true setzen.
    ...(process.env.STRIPE_TERMS_CONSENT === 'true'
      ? {
          consent_collection: { terms_of_service: 'required' as const },
          custom_text: {
            terms_of_service_acceptance: {
              message: `Ich akzeptiere die [AGB](${siteUrl}/agb) und habe die [Widerrufsbelehrung](${siteUrl}/widerruf) gelesen.`,
            },
          },
        }
      : {}),
    metadata: { cart: items.map((i) => `${i.id}x${i.qty}`).join(',') },
    success_url: `${siteUrl}/danke?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${siteUrl}/abgebrochen`,
  });

  if (!session.url) throw new CheckoutError('Stripe hat keine Checkout-URL geliefert.', 502);
  return session.url;
}

/** Fehler in eine sichere Antwort für den Browser umwandeln */
export function toErrorResponse(e: unknown): { status: number; error: string } {
  if (e instanceof CheckoutError) return { status: e.status, error: e.message };
  console.error('[checkout]', e);
  return { status: 500, error: 'Die Kasse ist gerade nicht erreichbar. Bitte versuch es gleich nochmal.' };
}
