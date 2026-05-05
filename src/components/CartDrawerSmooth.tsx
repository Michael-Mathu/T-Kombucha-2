import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ArrowRight } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import './CartDrawerSmooth.css';

export default function CartDrawerSmooth() {
  const isOpen = useCartStore((s) => s.isOpen);
  const items = useCartStore((s) => s.items);
  const closeCart = useCartStore((s) => s.closeCart);
  const incrementQty = useCartStore((s) => s.incrementQty);
  const decrementQty = useCartStore((s) => s.decrementQty);
  const removeItem = useCartStore((s) => s.removeItem);
  const cartTotal = useCartStore((s) => s.cartTotal());

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeCart}
          />

          {/* Drawer */}
          <motion.aside
            className="cart-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="cart-header">
              <h2 className="cart-title">Your Cold-Box</h2>
              <button className="cart-close" onClick={closeCart} aria-label="Close cart">
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="cart-empty">
                <div className="empty-icon">
                  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <circle cx="24" cy="24" r="23" stroke="var(--ferment-glow)" strokeWidth="1" strokeDasharray="4 4" />
                    <path d="M24 16v16M16 24h16" stroke="var(--brew-copper)" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </div>
                <p>Your ritual awaits.</p>
                <span className="empty-sub">Add a flavor to begin.</span>
              </div>
            ) : (
              <>
                <ul className="cart-items">
                  {items.map((item) => (
                    <motion.li
                      key={item.id}
                      className="cart-item"
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                    >
                      <div
                        className="item-swatch"
                        style={{ background: item.color }}
                      />
                      <div className="item-info">
                        <span className="item-name">{item.name}</span>
                        <span className="item-variant">
                          {item.packSize} · KSh {item.price}
                        </span>
                      </div>
                      <div className="item-qty">
                        <button
                          onClick={() => decrementQty(item.id)}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={14} />
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          onClick={() => incrementQty(item.id)}
                          aria-label="Increase quantity"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <button
                        className="item-remove"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                      >
                        <X size={14} />
                      </button>
                    </motion.li>
                  ))}
                </ul>

                <div className="cart-footer">
                  <div className="cart-total-row">
                    <span>Total</span>
                    <span className="cart-total">KSh {cartTotal}</span>
                  </div>
                  <button className="checkout-btn">
                    <span>Checkout</span>
                    <ArrowRight size={16} />
                  </button>
                  <p className="shipping-note">
                    Free shipping on orders over KSh 3000. Brewed fresh, shipped cold.
                  </p>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
