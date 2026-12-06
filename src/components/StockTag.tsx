export default function StockTag({ stock }: { stock: number }) {
  if (stock <= 0) return <span className="tag made">Auf Bestellung</span>;
  return <span className="tag">{stock <= 2 ? `Nur noch ${stock}` : 'Auf Lager'}</span>;
}
