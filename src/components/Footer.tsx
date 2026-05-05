import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  const WHATSAPP_LINK = 'https://wa.me/254783941509';
  const INSTAGRAM_LINK = 'https://www.instagram.com/te_kombucha254?igsh=a200cWh4dWxleGNx';
  const TIKTOK_LINK = 'https://www.tiktok.com/@te_kombucha254?_r=1&_t=ZS-965Mx8DIrPb';
  const EMAIL = 'thebrewalchemists@gmail.com';

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span className="logo-te">Te</span>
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
            <a href={INSTAGRAM_LINK} target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href={TIKTOK_LINK} target="_blank" rel="noopener noreferrer">TikTok</a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a href={`mailto:${EMAIL}`}>Email</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2024 Te Kombucha. All rights reserved.</span>
          <div className="footer-legal">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
