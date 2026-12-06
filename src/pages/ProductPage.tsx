import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ProductImage from '../components/ProductImage';
import ProductCard from '../components/ProductCard';
import StockTag from '../components/StockTag';
import { useCart } from '../context/CartContext';
import { findBySlug, FREE_SHIPPING_FROM_CENTS, MAX_QTY_PER_ITEM, PRODUCTS, SHIPPING_CENTS } from '../data/products';
import { PRICE_NOTE } from '../config';
import { euro } from '../lib/format';
import NotFound from './NotFound';

export default function ProductPage() {
  const { slug = '' } = useParams();
  const product = findBySlug(slug);
  const [img, setImg] = useState(0);
  const [qty, setQty] = useState(1);
  const { add, open } = useCart();

  if (!product) return <NotFound />;
  const related = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);

  return (
    <>
      <section className="band page">
        <div className="in">
          <Link className="back" to={`/shop?kategorie=${product.category}`}>← Zurück zum Shop</Link>
          <div className="detail">
            <div className="gallery">
              <div className="main-img">
                <ProductImage key={img} product={product} index={img} />
              </div>
              {product.images.length > 1 && (
                <div className="thumbs">
                  {product.images.map((_, i) => (
                    <button key={i} onClick={() => setImg(i)} aria-pressed={i === img} aria-label={`Bild ${i + 1}`}>
                      <ProductImage product={product} index={i} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="info">
              <h1>{product.name}</h1>
              <div className="row">
                <span className="price big">{euro(product.price)}</span>
                <StockTag stock={product.stock} />
              </div>
              <p className="small">{PRICE_NOTE}, zzgl. {euro(SHIPPING_CENTS)} Versand (ab {euro(FREE_SHIPPING_FROM_CENTS)} gratis)</p>
              <p className="lead">{product.description}</p>
              <dl>
                <dt>Material</dt><dd>{product.material}</dd>
                <dt>Größe</dt><dd>{product.size}</dd>
                <dt>Pflege</dt><dd>{product.care}</dd>
                <dt>Lieferung</dt><dd>{product.stock > 0 ? 'Versand in 2–4 Werktagen' : 'Anfertigung in 1–3 Wochen'}</dd>
              </dl>
              <div className="buy">
                <label htmlFor="qty" className="sr">Menge</label>
                <select id="qty" value={qty} onChange={(e) => setQty(Number(e.target.value))}>
                  {Array.from({ length: product.stock > 0 ? Math.min(product.stock, MAX_QTY_PER_ITEM) : 5 }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
                <button
                  className="btn"
                  onClick={() => {
                    add(product.id, qty);
                    open();
                  }}
                >
                  In den Warenkorb
                </button>
              </div>
              {product.stock <= 0 && (
                <p className="small">Wird nach deiner Bestellung für dich angefertigt. Wünsche (z. B. Name oder Farbe) gibst du an der Kasse an.</p>
              )}
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="band tint">
          <div className="in">
            <h2 className="mb">Passt dazu</h2>
            <div className="grid">{related.map((p) => <ProductCard key={p.id} product={p} />)}</div>
          </div>
        </section>
      )}
    </>
  );
}
