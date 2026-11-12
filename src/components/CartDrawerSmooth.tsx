import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { X, Minus, Plus, ArrowRight, MessageCircle } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { BRAND } from '../data/brand';
import './CartDrawerSmooth.css';

const FREE_DELIVERY_OVER = 3000;
const fmt = (n: number) => n.toLocaleString('en-KE');

/**
 * The drawer reviews the bag. Payment happens on /checkout,
 * so there is one checkout flow to maintain, not two.
 */
export default function CartDrawerSmooth() {
  const navigate = useNavigate();
  const isOpen = useCartStore((s) => s.isOpen);
  const items = useCartStore((s) => s.items);
  const closeCart = useCartStore((s) => s.closeCart);
  const incrementQty = useCartStore((s) => s.incrementQty);
  const decrementQty = useCartStore((s) => s.decrementQty);
  const removeItem = useCartStore((s) => s.removeItem);
  const clearCart = useCartStore((s) => s.clearCart);
  const cartTotal = useCartStore((s) => s.cartTotal());
  const cartCount = useCartStore((s) => s.cartCount());

  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  /* Close on Escape */
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, closeCart]);

  const remaining = Math.max(0, FREE_DELIVERY_OVER - cartTotal);
  const progress = Math.min(100, (cartTotal / FREE_DELIVERY_OVER) * 100);

  const handleCheckout = () => {
    closeCart();
    navigate('/checkout');
  };

  const handleWhatsApp = () => {
    const itemList = items
      .map((item) => `- ${item.quantity}x ${item.name} (${item.packSize === '500ml' ? '500ml bottle' : '6-pack'}) @ KSh ${item.price} each`)
      .join('%0A');
    const message = `Té · Kombucha order:%0A%0A${itemList}%0A%0ATotal: KSh ${cartTotal}%0A%0APlease confirm delivery details.`;
    const cleanPhone = BRAND.whatsapp.replace(/\D/g, '');
    window.open(`https://wa.me/${cleanPhone}?text=${message}`, '_blank', 'noopener');
    clearCart();
    closeCart();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeCart}
          />

          <motion.aside
            className="cart-drawer"
            role="dialog"
            aria-label="Your bag"
            aria-modal="true"
            variants={{
              initial: isMobile ? { y: '100%' } : { x: '100%' },
              animate: isMobile ? { y: 0 } : { x: 0 },
              exit: isMobile ? { y: '100%' } : { x: '100%' },
            }}
            initial="initial"
            animate="animate"
            exit="exit"
            drag={isMobile ? 'y' : false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={0.2}
            onDragEnd={(_, info) => {
              if (isMobile && info.offset.y > 150) closeCart();
            }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
          >
            {isMobile && <div className="cart-drag-handle" />}

            <div className="cart-header">
              <h2 className="cart-title">
                Your bag
                {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
              </h2>
              <button className="cart-close" onClick={closeCart} aria-label="Close bag">
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="cart-empty">
                <div className="empty-icon">
                  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <circle cx="24" cy="24" r="23" stroke="var(--accent)" strokeWidth="1" strokeDasharray="4 4" />
                    <path d="M24 16v16M16 24h16" stroke="var(--tea)" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </div>
                <p>Your bag is empty.</p>
                <span className="empty-sub">Add a flavour to begin.</span>
                <button
                  className="btn-outline"
                  onClick={() => {
                    closeCart();
                    navigate('/#shop');
                  }}
                >
                  Shop flavours
                </button>
              </div>
            ) : (
              <>
                {/* Items: always visible, always editable */}
                <ul className="cart-items">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.li
                        key={item.id}
                        className="cart-item"
                        layout
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20, height: 0 }}
                        transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                      >
                        <div className="item-swatch" style={{ background: item.color }} />
                        <div className="item-info">
                          <span className="item-name">{item.name}</span>
                          <span className="item-variant">
                            {item.packSize === '500ml' ? 'Bottle · 500ml' : '6-pack'} · KSh {fmt(item.price)}
                          </span>
                        </div>
                        <div className="item-qty">
                          <button onClick={() => decrementQty(item.id)} aria-label={`Decrease quantity of ${item.name}`}>
                            <Minus size={14} />
                          </button>
                          <span aria-live="polite">{item.quantity}</span>
                          <button onClick={() => incrementQty(item.id)} aria-label={`Increase quantity of ${item.name}`}>
                            <Plus size={14} />
                          </button>
                        </div>
                        <button className="item-remove" onClick={() => removeItem(item.id)} aria-label={`Remove ${item.name}`}>
                          <X size={14} />
                        </button>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>

                <div className="cart-footer">
                  {/* Free-delivery progress */}
                  <div className="delivery-progress">
                    <p className="delivery-text">
                      {remaining > 0
                        ? <>Add <strong>KSh {fmt(remaining)}</strong> more for free delivery in Nairobi.</>
                        : <><strong>Free delivery</strong> in Nairobi unlocked.</>}
                    </p>
                    <div className="delivery-bar" aria-hidden="true">
                      <div className="delivery-bar-fill" style={{ width: `${progress}%` }} />
                    </div>
                  </div>

                  <div className="cart-total-row">
                    <span>Subtotal</span>
                    <span className="cart-total">KSh {fmt(cartTotal)}</span>
                  </div>

                  <button className="checkout-btn" onClick={handleCheckout}>
                    <span>Checkout</span>
                    <ArrowRight size={16} />
                  </button>
                  <button className="whatsapp-btn" onClick={handleWhatsApp}>
                    <MessageCircle size={16} />
                    <span>Order on WhatsApp instead</span>
                  </button>
                  <p className="shipping-note">Delivery KSh 300 in Nairobi. Packed cold.</p>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
