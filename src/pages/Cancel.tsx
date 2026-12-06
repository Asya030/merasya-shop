import { useCart } from '../context/CartContext';

export default function Cancel() {
  const { open } = useCart();
  return (
    <section className="band page center-page">
      <div className="in narrow">
        <h1>Bezahlung abgebrochen</h1>
        <p className="lead">Kein Problem, es wurde nichts abgebucht. Dein Warenkorb ist noch da.</p>
        <button className="btn" onClick={open}>Zum Warenkorb</button>
      </div>
    </section>
  );
}
