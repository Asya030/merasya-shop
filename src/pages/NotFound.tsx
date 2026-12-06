import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="band page center-page">
      <div className="in narrow">
        <h1>Hier ist leider nichts</h1>
        <p className="lead">Diese Seite gibt es nicht (mehr). Vielleicht findest du im Shop, was du suchst.</p>
        <Link className="btn" to="/shop">Zum Shop</Link>
      </div>
    </section>
  );
}
