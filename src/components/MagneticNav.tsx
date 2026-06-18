import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShoppingBag, Sun, Moon, Menu, X } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import OptimizedImage from '../utils/optimizedImage';
import './MagneticNav.css';

const NAV_LINKS = [
  { label: 'Flavours', href: '/#shop' },
  { label: 'Process', href: '/#process' },
  { label: 'Team', href: '/#team' },
  { label: 'Story', href: '/about' },
];

interface NavProps {
  theme?: string;
  toggleTheme?: () => void;
}

export default function MagneticNav({ theme, toggleTheme }: NavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const cartCount = useCartStore((s) => s.cartCount());
  const toggleCart = useCartStore((s) => s.toggleCart);

  useEffect(() => {
    const onScroll = () => {
      const current = window.scrollY;
      setScrolled(current > 60);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.header
        className={`magnetic-nav ${scrolled ? 'scrolled' : ''}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
      >
        <div className="nav-inner">
          <Link to="/" className="nav-logo">
            <OptimizedImage src="/logo.png" alt="Té · Kombucha" className="brand-logo" lazy={false} />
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

            <button className="cart-trigger" onClick={toggleCart} aria-label={cartCount > 0 ? `Open cart, ${cartCount} items` : 'Open cart'}>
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
              Order
            </Link>

            <button
              className="mobile-menu-trigger"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              id="mobile-nav-menu"
              className="mobile-dropdown"
              role="navigation"
              aria-label="Mobile navigation"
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
                Order
              </Link>
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.header>


      {/* Floating cart button for mobile (visible only when cart has items) */}
      <AnimatePresence>
        {cartCount > 0 && (
          <motion.button
            className="floating-cart-btn"
            onClick={toggleCart}
            initial={{ scale: 0, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0, opacity: 0, y: 50 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label={`Open cart with ${cartCount} items`}
          >
            <ShoppingBag size={24} strokeWidth={1.5} />
            <span className="floating-cart-badge">{cartCount}</span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
