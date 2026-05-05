import { Link } from 'react-router-dom';
import { BRAND } from '../data/brand';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span className="logo-te">Té</span>
              <span className="logo-dot">·</span>
              <span className="logo-kombucha">Kombucha</span>
            </Link>
            <p className="footer-tagline">
              Raw culture. No shortcuts.
              <br />
              Brewed in the city, for the city.
            </p>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Shop</h4>
            <Link to="/#shop">All Flavors</Link>
            <Link to="/#shop">Build a Box</Link>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Company</h4>
            <Link to="/about">Our Story</Link>
            <Link to="/partnership">Partnership</Link>
            <a href="#wholesale">Wholesale</a>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Connect</h4>
            <a href={BRAND.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href={BRAND.tiktok} target="_blank" rel="noopener noreferrer">TikTok</a>
            <a href={BRAND.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a href={`mailto:${BRAND.email}`}>Email</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Té Kombucha. All rights reserved.</span>
          <div className="footer-legal">
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
