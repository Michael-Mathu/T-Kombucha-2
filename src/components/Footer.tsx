import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BRAND } from '../data/brand';
import OptimizedImage from '../utils/optimizedImage';
import './Footer.css';

export default function Footer() {
  const [email, setEmail] = useState('');

  return (
    <footer className="site-footer">
      <div className="container">
        {/* ─── CTA Block ─── */}
        <motion.div
          className="footer-cta"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        >
          <h2 className="footer-cta-title">
            <span>READY TO</span>
            <span className="footer-cta-accent">SIP REAL?</span>
          </h2>
        </motion.div>

        {/* ─── Email Signup ─── */}
        <motion.div
          className="footer-signup"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.7 }}
        >
          <div className="signup-row">
            <input
              type="email"
              placeholder="your@email.com"
              className="signup-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button className="signup-btn" type="button">
              Get Updates
            </button>
          </div>
          <p className="signup-note">
            Join the Té community. No spam, just brewing culture.
          </p>
        </motion.div>

        {/* ─── Brand Description ─── */}
        <motion.div
          className="footer-brand-desc"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <p>
            Té · Kombucha is a craft-brewed, raw kombucha made in Nairobi with
            locally sourced botanicals, live cultures, and zero shortcuts.
            Live balanced. Sip real.
          </p>
        </motion.div>

        {/* ─── Footer Links Grid ─── */}
        <div className="footer-grid">
          <div className="footer-col">
            <h4 className="footer-heading">Products</h4>
            <Link to="/flavor/hibiscus-strawberry">Hibiscus & Strawberry</Link>
            <Link to="/flavor/mango-basil">Mango & Basil</Link>
            <Link to="/flavor/lemon-ginger">Lemon & Ginger</Link>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Quick Links</h4>
            <Link to="/">Home</Link>
            <Link to="/#shop">Flavours</Link>
            <Link to="/#process">Process</Link>
            <Link to="/#team">Team</Link>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Company</h4>
            <Link to="/about">Story</Link>
            <Link to="/partnership">Partnership</Link>
            <Link to="/events">Events</Link>
            <a href={`mailto:${BRAND.email}`}>Contact</a>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Connect</h4>
            <a href={BRAND.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href={BRAND.tiktok} target="_blank" rel="noopener noreferrer">TikTok</a>
            <a href={BRAND.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </div>
        </div>

        {/* ─── Bottom Bar ─── */}
        <div className="footer-bottom">
          <div className="footer-bottom-brand">
            <Link to="/" className="footer-logo">
              <OptimizedImage src="/logo.png" alt="Té · Kombucha" className="footer-brand-logo" lazy={false} />
            </Link>
          </div>
          <span className="footer-copy">
            © {new Date().getFullYear()} Té · Kombucha. All rights reserved.
          </span>
          <div className="footer-legal">
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
          </div>
        </div>
      </div>

      {/* Giant watermark */}
      <div className="footer-watermark" aria-hidden="true">
        Té
      </div>
    </footer>
  );
}
