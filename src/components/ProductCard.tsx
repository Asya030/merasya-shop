import { Link } from 'react-router-dom';
import type { Product } from '../data/products';
import { euro } from '../lib/format';
import { useCart } from '../context/CartContext';
import { useToast } from './Toast';
import ProductImage from './ProductImage';
import StockTag from './StockTag';

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const toast = useToast();
  return (
    <article className="p">
      <Link className="art" to={`/produkt/${product.slug}`} aria-label={`${product.name} ansehen`}>
        <ProductImage product={product} />
      </Link>
      <div className="b">
        <h3>
          <Link to={`/produkt/${product.slug}`}>{product.name}</Link>
        </h3>
        <span className="small">{product.material}</span>
        <div className="row">
          <span className="price">{euro(product.price)}</span>
          <StockTag stock={product.stock} />
        </div>
        <button
          className="btn"
          onClick={() => {
            add(product.id);
            toast(`Im Warenkorb: ${product.name}`);
          }}
        >
          In den Warenkorb
        </button>
      </div>
    </article>
  );
}
