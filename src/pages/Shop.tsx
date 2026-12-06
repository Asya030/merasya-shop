import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { CATEGORIES, PRODUCTS, type Category } from '../data/products';

type Sort = 'neu' | 'auf' | 'ab';

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const cat = (params.get('kategorie') as Category | null) ?? 'alle';
  const [q, setQ] = useState('');
  const [sort, setSort] = useState<Sort>('neu');

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    const filtered = PRODUCTS.filter(
      (p) =>
        (cat === 'alle' || p.category === cat) &&
        (!term || `${p.name} ${p.description} ${p.material}`.toLowerCase().includes(term)),
    );
    return filtered.sort((a, b) => (sort === 'auf' ? a.price - b.price : sort === 'ab' ? b.price - a.price : b.id - a.id));
  }, [cat, q, sort]);

  return (
    <section className="band tint page">
      <div className="in">
        <div className="shead">
          <h1>Der Shop</h1>
          <div className="tools">
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Suchen, z. B. Socken" aria-label="Produkte suchen" />
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label="Sortieren">
              <option value="neu">Neueste zuerst</option>
              <option value="auf">Preis aufsteigend</option>
              <option value="ab">Preis absteigend</option>
            </select>
          </div>
        </div>

        <div className="filters" role="group" aria-label="Kategorien">
          {CATEGORIES.map((c) => (
            <button
              key={c.key}
              className="chip"
              aria-pressed={cat === c.key}
              onClick={() => setParams(c.key === 'alle' ? {} : { kategorie: c.key })}
            >
              {c.label}
            </button>
          ))}
        </div>

        {list.length ? (
          <div className="grid">{list.map((p) => <ProductCard key={p.id} product={p} />)}</div>
        ) : (
          <div className="empty">Nichts gefunden. Probier einen anderen Suchbegriff.</div>
        )}
      </div>
    </section>
  );
}
