import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BRAND } from '../data/brand';
import { Marquee } from './Alive';

import './Footer.css';

type SignupStatus = 'idle' | 'sending' | 'done' | 'error';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<SignupStatus>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setStatus('done');
        setMessage("You're on the list. We'll write when a new batch is ready.");
        setEmail('');
      } else {
        setStatus('error');
        setMessage(data.error || 'Something went wrong. Please try again.');
      }
    } catch {
      setStatus('error');
      setMessage('Could not reach the server. Please try again, or message us on WhatsApp.');
    }
  };

  return (
    <footer className="site-footer">
      <Marquee tone="mango" reverse items={['Sip real', 'Live balanced', 'Keep it cold', 'Brewed in Nairobi']} />
      <div className="container footer-inner">
        {/* ─── CTA Block ─── */}
        <motion.div
          className="footer-cta"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        >
          <h2 className="footer-cta-title">
            Ready to <em className="squiggle">sip real?</em>
          </h2>
          <p className="footer-cta-sub">
            Get a note when a new batch is bottled, and where we'll be next.
          </p>
        </motion.div>

        {/* ─── Email Signup ─── */}
        <motion.form
          className="footer-signup"
          onSubmit={handleSubmit}
          noValidate
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.7 }}
        >
          <div className="signup-row">
            <label htmlFor="footer-email" className="sr-only">Email address</label>
            <input
              id="footer-email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="you@email.com"
              className="signup-input"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status !== 'idle') setStatus('idle');
              }}
              aria-invalid={status === 'error'}
              aria-describedby="signup-status"
            />
            <button className="signup-btn" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Get updates'}
            </button>
          </div>
          <p
            id="signup-status"
            className={`signup-note ${status === 'error' ? 'is-error' : ''} ${status === 'done' ? 'is-done' : ''}`}
            role="status"
            aria-live="polite"
          >
            {message || 'No spam. Just brewing news.'}
          </p>
        </motion.form>

        {/* ─── Brand Description ─── */}
        <div className="footer-brand-desc">
          <p>
            Té · Kombucha is raw, small-batch kombucha made in Nairobi with
            locally sourced botanicals and live cultures. Live balanced. Sip real.
          </p>
        </div>

        {/* ─── Footer Links Grid ─── */}
        <div className="footer-grid">
          <div className="footer-col">
            <h4 className="footer-heading">Flavours</h4>
            <Link to="/flavor/hibiscus-strawberry">Hibiscus &amp; Strawberry</Link>
            <Link to="/flavor/mango-basil">Mango &amp; Basil</Link>
            <Link to="/flavor/lemon-ginger">Lemon &amp; Ginger</Link>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Explore</h4>
            <Link to="/">Home</Link>
            <Link to="/#shop">Shop</Link>
            <Link to="/#process">How it's brewed</Link>
            <Link to="/#team">The team</Link>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Company</h4>
            <Link to="/about">Our story</Link>
            <Link to="/partnership">Stockists</Link>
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
            <Link to="/" className="footer-logo" aria-label="Té · Kombucha home">
              <img src="/logo-light.png" alt="" className="footer-brand-logo" width="49" height="36" loading="lazy" decoding="async" />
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
