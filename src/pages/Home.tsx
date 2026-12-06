import { Link } from 'react-router-dom';
import HeroArt from '../components/HeroArt';
import ProductCard from '../components/ProductCard';
import Faq from '../components/Faq';
import Wave from '../components/Wave';
import { PRODUCTS } from '../data/products';

export default function Home() {
  const newest = [...PRODUCTS].sort((a, b) => b.id - a.id).slice(0, 4);
  return (
    <>
      <section className="band hero">
        <div className="in">
          <div className="hero-top">
            <h1>Perlen, Maschen und ganz viel Handarbeit</h1>
            <div>
              <p>Jedes Stück von Merasya ist von mir selbst gefädelt, gestrickt oder gehäkelt. Keine Massenware, sondern Unikate und kleine Serien.</p>
              <div className="acts">
                <Link className="btn" to="/shop">Zum Shop</Link>
                <Link className="btn ghost" to="/wunschstueck">Wunschstück anfragen</Link>
              </div>
            </div>
          </div>
          <div className="stage"><HeroArt /></div>
        </div>
      </section>

      <section className="band tint">
        <div className="in">
          <div className="shead">
            <h2>Neu im Shop</h2>
            <Link className="btn ghost" to="/shop">Alle Stücke ansehen</Link>
          </div>
          <div className="grid">
            {newest.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      <Wave from="var(--sand)" to="var(--bg)" />
      <section className="band">
        <div className="in">
          <h2 className="mb">Stöbern nach Kategorie</h2>
        </div>
        <div className="in cats">
          {[
            ['schmuck', 'Perlenschmuck', 'Ketten und Armbänder'],
            ['taschen', 'Taschen', 'Gehäkelt und gestrickt'],
            ['socken', 'Socken', 'Warm und weich'],
            ['muetzen', 'Mützen', 'Mit und ohne Bommel'],
          ].map(([key, title, sub]) => (
            <Link key={key} className={`cat cat-${key}`} to={`/shop?kategorie=${key}`}>
              <strong>{title}</strong>
              <span>{sub}</span>
            </Link>
          ))}
        </div>
      </section>

      <Wave from="var(--bg)" to="var(--sand)" flip />
      <Faq />
    </>
  );
}
