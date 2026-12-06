import { useState } from 'react';
import { ART } from '../lib/art';
import type { Product } from '../data/products';

interface Props {
  product: Product;
  index?: number;
  className?: string;
}

/** Zeigt das Produktfoto; fehlt es, wird automatisch die Illustration gezeichnet. */
export default function ProductImage({ product, index = 0, className }: Props) {
  const src = product.images[index];
  const [failed, setFailed] = useState(!src);

  if (failed) {
    return (
      <svg
        className={className}
        viewBox="0 0 200 200"
        role="img"
        aria-label={product.name}
        dangerouslySetInnerHTML={{ __html: ART[product.art](product.colors) }}
      />
    );
  }
  return (
    <img
      className={className}
      src={src}
      alt={product.name}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}
