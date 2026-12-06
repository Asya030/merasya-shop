import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Success() {
  const { clear } = useCart();
  useEffect(() => {
    clear();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section className="band page center-page">
      <div className="in narrow">
        <h1>Danke für deine Bestellung!</h1>
        <p className="lead">Die Zahlung ist angekommen. Du bekommst gleich eine Bestätigung per E-Mail. Ich packe dein Paket mit viel Liebe.</p>
        <Link className="btn" to="/shop">Weiter stöbern</Link>
      </div>
    </section>
  );
}
