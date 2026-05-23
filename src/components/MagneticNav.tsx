import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Sun, Moon, Home, Package, Info, Menu, X } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import './MagneticNav.css';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Flavours', href: '/#shop' },
  { label: 'Our Process', href: '/#process' },
  { label: 'Team', href: '/#team' },
];

interface NavProps {
  theme?: string;
  toggleTheme?: () => void;
}

export default function MagneticNav({ theme, toggleTheme }: NavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [lastScroll, setLastScroll] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const cartCount = useCartStore((s) => s.cartCount());
  const toggleCart = useCartStore((s) => s.toggleCart);

  useEffect(() => {
    const onScroll = () => {
      const current = window.scrollY;
      setScrolled(current > 60);
      // Show/hide nav on scroll direction (Gigi-style)
      if (current > lastScroll && current > 200) {
        setVisible(false);
      } else {
        setVisible(true);
      }
      setLastScroll(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [lastScroll]);

  return (
    <>
      <motion.header
        className={`magnetic-nav ${scrolled ? 'scrolled' : ''}`}
        initial={{ y: -100 }}
        animate={{ y: visible ? 0 : -100 }}
        transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
      >
        <div className="nav-inner">
          <Link to="/" className="nav-logo">
            <img src="/logo.png" alt="Té Kombucha" className="brand-logo" />
          </Link>

          <nav className="nav-links-desktop">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} to={link.href} className="nav-link">
                {link.label}
                <span className="nav-link-underline" />
              </Link>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>

            <button className="cart-trigger" onClick={toggleCart} aria-label="Open cart">
              <ShoppingBag size={18} strokeWidth={1.5} />
              {cartCount > 0 && (
                <motion.span
                  className="cart-badge"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                >
                  {cartCount}
                </motion.span>
              )}
            </button>

            <Link to="/#shop" className="nav-cta-btn">
              Order Now
            </Link>

            <button
              className="mobile-menu-trigger"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              className="mobile-dropdown"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            >
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="mobile-nav-link"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/#shop"
                className="btn-accent mobile-cta"
                onClick={() => setMobileOpen(false)}
              >
                Order Now
              </Link>
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Mobile Bottom Pill Menu */}
      <nav className="mobile-pill-nav">
        <Link to="/" className={`pill-item ${location.pathname === '/' ? 'active' : ''}`}>
          <Home size={20} />
          <span>Home</span>
        </Link>
        <Link to="/about" className={`pill-item ${location.pathname === '/about' ? 'active' : ''}`}>
          <Info size={20} />
          <span>Story</span>
        </Link>
        <button onClick={toggleCart} className="pill-item">
          <div className="pill-cart-wrap">
            <ShoppingBag size={20} />
            {cartCount > 0 && <span className="pill-badge">{cartCount}</span>}
          </div>
          <span>Cart</span>
        </button>
        <Link to="/partnership" className={`pill-item ${location.pathname === '/partnership' ? 'active' : ''}`}>
          <Package size={20} />
          <span>Partner</span>
        </Link>
      </nav>
    </>
  );
}
