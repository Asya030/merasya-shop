import WishForm from '../components/WishForm';

export default function Wish() {
  return (
    <section className="band wish page">
      <div className="in wish-grid">
        <div>
          <h1>Dein Wunschstück</h1>
          <p className="lead">
            Lieblingsfarbe, dein Name auf Buchstabenperlen oder eine Mütze passend zum Schal? Beschreib mir deine Idee,
            ich melde mich mit Preis und Lieferzeit.
          </p>
          <p className="muted">Anfertigung meist in 1 bis 3 Wochen, je nach Stück.</p>
        </div>
        <WishForm />
      </div>
    </section>
  );
}
