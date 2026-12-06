import { Link } from 'react-router-dom';
import { CONTACT_EMAIL, INSTAGRAM, TIKTOK } from '../config';
import Wave from './Wave';

export default function Footer() {
  return (
    <div className="footer-wrap">
    <Wave from="transparent" to="var(--sea)" />
    <footer className="band footer">
      <div className="in footer-grid">
        <div>
          <h3>Merasya</h3>
          <p>Perlenschmuck, Taschen, Socken und Mützen mit Strandgefühl, alles von Hand gemacht.</p>
        </div>
        <div>
          <strong>Kontakt</strong>
          <ul>
            <li><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
            <li><a href={`https://www.instagram.com/${INSTAGRAM}`} target="_blank" rel="noreferrer">Instagram @{INSTAGRAM}</a></li>
            <li><a href={`https://www.tiktok.com/@${TIKTOK}`} target="_blank" rel="noreferrer">TikTok @{TIKTOK}</a></li>
          </ul>
        </div>
        <div>
          <strong>Rechtliches</strong>
          <ul>
            <li><Link to="/impressum">Impressum</Link></li>
            <li><Link to="/datenschutz">Datenschutz</Link></li>
            <li><Link to="/agb">AGB</Link></li>
            <li><Link to="/widerruf">Widerrufsbelehrung</Link></li>
            <li><Link to="/versand">Versand und Zahlung</Link></li>
          </ul>
        </div>
      </div>
      <p className="in copy">© {new Date().getFullYear()} Merasya · Handgemacht in Berlin</p>
    </footer>
    </div>
  );
}
