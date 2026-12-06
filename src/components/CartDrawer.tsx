import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { FREE_SHIPPING_FROM_CENTS, MAX_QTY_PER_ITEM } from '../data/products';
import { euro } from '../lib/format';
import ProductImage from './ProductImage';

export default function CartDrawer() {
  const { lines, subtotal, shipping, total, isOpen, close, setQty } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [close]);

  async function checkout() {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: lines.map((l) => ({ id: l.product.id, qty: l.qty })) }),
      });
      const data = (await res.json().catch(() => ({}))) as { url?: string; error?: string };
      if (!res.ok || !data.url) throw new Error(data.error || 'Die Kasse ist gerade nicht erreichbar.');
      window.location.href = data.url; // weiter zu Stripe Checkout
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unbekannter Fehler');
      setLoading(false);
    }
  }

  return (
    <>
      <div className={`scrim${isOpen ? ' on' : ''}`} onClick={close} />
      <aside className={`drawer${isOpen ? ' on' : ''}`} aria-label="Warenkorb" aria-hidden={!isOpen}>
        <div className="dh">
          <h2>Warenkorb</h2>
          <button className="x" onClick={close} aria-label="Warenkorb schließen">✕</button>
        </div>

        <div className="db">
          {lines.length === 0 ? (
            <div className="empty">
              <p>Dein Warenkorb ist noch leer.</p>
              <Link className="btn" to="/shop" onClick={close}>Zum Shop</Link>
            </div>
          ) : (
            <>
              {lines.map(({ product, qty }) => (
                <div className="ci" key={product.id}>
                  <ProductImage product={product} className="thumb" />
                  <div>
                    <Link to={`/produkt/${product.slug}`} onClick={close}><strong>{product.name}</strong></Link>
                    <div className="small">
                      {euro(product.price)}
                      {product.stock <= 0 && ' · auf Bestellung'}
                    </div>
                  </div>
                  <div className="qty">
                    <button onClick={() => setQty(product.id, qty - 1)} aria-label={`${product.name}: eins weniger`}>−</button>
                    <span>{qty}</span>
                    <button
                      onClick={() => setQty(product.id, qty + 1)}
                      disabled={qty >= MAX_QTY_PER_ITEM}
                      aria-label={`${product.name}: eins mehr`}
                    >+</button>
                  </div>
                </div>
              ))}
              <p className="small">
                {subtotal < FREE_SHIPPING_FROM_CENTS
                  ? `Noch ${euro(FREE_SHIPPING_FROM_CENTS - subtotal)} bis zum kostenlosen Versand.`
                  : 'Der Versand ist kostenlos.'}
              </p>
            </>
          )}
        </div>

        {lines.length > 0 && (
          <div className="df">
            <div className="sum"><span>Zwischensumme</span><span>{euro(subtotal)}</span></div>
            <div className="sum"><span>Versand (DE)</span><span>{shipping ? euro(shipping) : 'gratis'}</span></div>
            <div className="sum t"><span>Gesamt</span><span>{euro(total)}</span></div>
            {error && <p className="err" role="alert">{error}</p>}
            <button className="btn" onClick={checkout} disabled={loading}>
              {loading ? 'Kasse wird geöffnet …' : 'Sicher bezahlen'}
            </button>
            <p className="small center">Zahlung über Stripe: Karte, PayPal, Klarna u. a.</p>
          </div>
        )}
      </aside>
    </>
  );
}
