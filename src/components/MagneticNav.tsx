import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Sun, Moon, Home, Package, Info, Calendar } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import './MagneticNav.css';

const NAV_LINKS = [
  { label: 'Shop', href: '/#shop', icon: <Package size={20} /> },
  { label: 'Story', href: '/about', icon: <Info size={20} /> },
  { label: 'Wholesale', href: '/partnership', icon: <Home size={20} /> },
  { label: 'Events', href: '/events', icon: <Calendar size={20} /> },
];

interface NavProps {
  theme?: string;
  toggleTheme?: () => void;
}

export default function MagneticNav({ theme, toggleTheme }: NavProps) {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const cartCount = useCartStore((s) => s.cartCount());
  const toggleCart = useCartStore((s) => s.toggleCart);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.header
        className={`magnetic-nav ${scrolled ? 'scrolled' : ''}`}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
      >
        <div className="nav-inner">
          <Link to="/" className="nav-logo">
            <img src="/logo.png" alt="Té Kombucha" className="brand-logo" />
          </Link>

          <nav className="nav-links-desktop">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} to={link.href} className="nav-link">
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="nav-actions">
            <button 
              className="theme-toggle" 
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>

            <button className="cart-trigger" onClick={toggleCart} aria-label="Open cart">
              <ShoppingBag size={20} strokeWidth={1.5} />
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
          </div>
        </div>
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
