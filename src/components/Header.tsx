import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  const { count, open } = useCart();
  return (
    <header className="nav">
      <div className="nav-in">
        <Link className="logo" to="/" aria-label="Merasya Startseite">
          <svg viewBox="0 0 64 64" aria-hidden="true">
            <circle cx="32" cy="32" r="30" fill="#0a4d8c" />
            <circle cx="42" cy="24" r="9" fill="#ffb84d" />
            <path d="M4 40q7-6 14 0t14 0 14 0 14 0v20H4z" fill="#7fd0e6" />
            <path d="M8 50q6-5 12 0t12 0 12 0 12 0" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
          </svg>
          Merasya
        </Link>
        <nav className="links" aria-label="Hauptnavigation">
          <NavLink to="/shop">Shop</NavLink>
          <NavLink to="/wunschstueck">Wunschstück</NavLink>
          <NavLink to="/ueber-mich">Über mich</NavLink>
        </nav>
        <ThemeToggle />
        <button className="btn cartbtn" onClick={open} aria-label={`Warenkorb öffnen, ${count} Artikel`}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z" />
            <path d="M9 8V6a3 3 0 0 1 6 0v2" />
          </svg>
          <span className="lbl">Warenkorb</span>
          <b>{count}</b>
        </button>
      </div>
    </header>
  );
}
