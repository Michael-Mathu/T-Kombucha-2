import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ArrowRight, ChevronLeft } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import MpesaCheckout from './MpesaCheckout';
import AirtelCheckout from './AirtelCheckout';
import { BRAND } from '../data/brand';
import './CartDrawerSmooth.css';

export default function CartDrawerSmooth() {
  const isOpen = useCartStore((s) => s.isOpen);
  const items = useCartStore((s) => s.items);
  const closeCart = useCartStore((s) => s.closeCart);
  const incrementQty = useCartStore((s) => s.incrementQty);
  const decrementQty = useCartStore((s) => s.decrementQty);
  const removeItem = useCartStore((s) => s.removeItem);
  const clearCart = useCartStore((s) => s.clearCart);
  const cartTotal = useCartStore((s) => s.cartTotal());

  const [view, setView] = useState<'CART' | 'CHECKOUT'>('CART');
  const [checkoutMethod, setCheckoutMethod] = useState<'MPESA' | 'AIRTEL' | 'WHATSAPP'>('WHATSAPP');
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [showDetails, setShowDetails] = useState(false);
  const [detailsName, setDetailsName] = useState('');
  const [detailsPhone, setDetailsPhone] = useState('');
  const [detailsAddress, setDetailsAddress] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        setView('CART');
        setShowDetails(false);
        setOrderPlaced(false);
      }, 300);
    }
  }, [isOpen]);

  const handlePaymentSuccess = () => {
    setShowDetails(true);
  };

  const handleCheckout = () => {
    if (checkoutMethod === 'WHATSAPP') {
      const itemList = items
        .map((item) => `- ${item.quantity}x ${item.name} (${item.packSize === '500ml' ? '500ml bottle' : '6-pack'}) @ KSh ${item.price} each`)
        .join('%0A');
      const message = `Té · Kombucha Order:%0A%0AItems:%0A${itemList}%0A%0ATotal: KSh ${cartTotal}%0A%0APlease confirm delivery details.`;
      const cleanPhone = BRAND.whatsapp.replace(/\D/g, '');
      window.open(`https://wa.me/${cleanPhone}?text=${message}`, '_blank');
      clearCart();
      closeCart();
    } else if (checkoutMethod === 'MPESA' || checkoutMethod === 'AIRTEL') {
      setView('CHECKOUT');
    }
  };

  const submitOrder = async () => {
    if (!detailsName.trim() || !detailsPhone.trim()) return;
    try {
      await fetch('/api/orders/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer: { name: detailsName, phone: detailsPhone },
          delivery: detailsAddress ? { address: detailsAddress, city: 'Nairobi' } : undefined,
          items: items.map(i => ({ id: i.id, name: i.name, packSize: i.packSize, price: i.price, quantity: i.quantity })),
          total: cartTotal,
          payment: { method: checkoutMethod, status: 'success' },
        }),
      });
    } catch {}
    setOrderPlaced(true);
    setTimeout(() => {
      clearCart();
      closeCart();
    }, 3000);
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
            aria-label="Shopping Cart"
            aria-modal="true"
            variants={{
              initial: isMobile ? { y: '100%' } : { x: '100%' },
              animate: isMobile ? { y: 0 } : { x: 0 },
              exit: isMobile ? { y: '100%' } : { x: '100%' },
            }}
            initial="initial"
            animate="animate"
            exit="exit"
            drag={isMobile ? "y" : false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={0.2}
            onDragEnd={(_, info) => {
              if (isMobile && info.offset.y > 150) closeCart();
            }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
          >
            {isMobile && <div className="cart-drag-handle" />}
            <div className="cart-header">
              {view === 'CHECKOUT' || showDetails ? (
                <button
                  className="cart-close"
                  onClick={() => { setView('CART'); setShowDetails(false); }}
                  style={{ width: 'auto', padding: '0 12px', borderRadius: '100px' }}
                >
                  <ChevronLeft size={18} />
                  <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>Back</span>
                </button>
              ) : (
                <h2 className="cart-title">Your Cold-Box</h2>
              )}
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
            ) : showDetails ? (
              <div style={{ padding: '0 var(--space-md)', flex: 1, overflowY: 'auto' }}>
                <ul className="cart-items">
                  {items.map((item) => (
                    <motion.li key={item.id} className="cart-item" layout initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}>
                      <div className="item-swatch" style={{ background: item.color }} />
                      <div className="item-info">
                        <span className="item-name">{item.name}</span>
                        <span className="item-variant">{item.packSize} · KSh {item.price}</span>
                      </div>
                      <div className="item-qty">
                        <button onClick={() => decrementQty(item.id)} aria-label={`Decrease quantity of ${item.name}`}><Minus size={14} /></button>
                        <span>{item.quantity}</span>
                        <button onClick={() => incrementQty(item.id)} aria-label={`Increase quantity of ${item.name}`}><Plus size={14} /></button>
                      </div>
                      <button className="item-remove" onClick={() => removeItem(item.id)} aria-label={`Remove ${item.name}`}><X size={14} /></button>
                    </motion.li>
                  ))}
                </ul>

                <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid var(--color-card-border)' }}>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 600, marginBottom: '12px', color: 'var(--color-text-primary)' }}>Your Details</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <input type="text" placeholder="Full Name *" value={detailsName} onChange={(e) => setDetailsName(e.target.value)} style={{ width: '100%', padding: '12px 14px', background: 'var(--color-card-bg)', border: '1px solid var(--color-card-border)', borderRadius: '10px', fontSize: '0.9rem', fontFamily: 'var(--font-sans)', color: 'var(--color-text-primary)', outline: 'none', boxSizing: 'border-box' }} />
                    <input type="tel" placeholder="Phone Number *" value={detailsPhone} onChange={(e) => setDetailsPhone(e.target.value)} style={{ width: '100%', padding: '12px 14px', background: 'var(--color-card-bg)', border: '1px solid var(--color-card-border)', borderRadius: '10px', fontSize: '0.9rem', fontFamily: 'var(--font-sans)', color: 'var(--color-text-primary)', outline: 'none', boxSizing: 'border-box' }} />
                    <input type="text" placeholder="Delivery Address (optional)" value={detailsAddress} onChange={(e) => setDetailsAddress(e.target.value)} style={{ width: '100%', padding: '12px 14px', background: 'var(--color-card-bg)', border: '1px solid var(--color-card-border)', borderRadius: '10px', fontSize: '0.9rem', fontFamily: 'var(--font-sans)', color: 'var(--color-text-primary)', outline: 'none', boxSizing: 'border-box' }} />
                    <button className="checkout-btn" onClick={submitOrder} style={{ marginTop: '4px' }}>
                      <span>{orderPlaced ? 'Order Placed!' : 'Confirm Order'}</span>
                      {!orderPlaced && <ArrowRight size={16} />}
                    </button>
                    {orderPlaced && <p style={{ fontSize: '0.8rem', color: 'var(--accent)', textAlign: 'center', marginTop: '4px' }}>Thank you! We'll start brewing soon.</p>}
                  </div>
                </div>
              </div>
            ) : view === 'CART' ? (
              <>
                <div className="cart-footer">
                  <div className="checkout-method-selector" style={{ marginBottom: '16px', borderTop: '1px solid var(--color-card-border)', paddingTop: '16px' }}>
                    <span style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '8px' }}>Checkout Method</span>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button className={`method-btn ${checkoutMethod === 'WHATSAPP' ? 'active' : ''}`} onClick={() => setCheckoutMethod('WHATSAPP')} style={{ flex: 1, padding: '10px', borderRadius: '8px', border: checkoutMethod === 'WHATSAPP' ? '1px solid var(--accent)' : '1px solid var(--color-card-border)', background: checkoutMethod === 'WHATSAPP' ? 'var(--color-card-bg)' : 'rgba(18, 18, 18, 0.02)', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s', color: 'var(--color-text-primary)' }}>WhatsApp</button>
                      <button className={`method-btn ${checkoutMethod === 'MPESA' ? 'active' : ''}`} onClick={() => setCheckoutMethod('MPESA')} style={{ flex: 1, padding: '10px', borderRadius: '8px', border: checkoutMethod === 'MPESA' ? '1px solid var(--accent)' : '1px solid var(--color-card-border)', background: checkoutMethod === 'MPESA' ? 'var(--color-card-bg)' : 'rgba(18, 18, 18, 0.02)', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s', color: 'var(--color-text-primary)' }}>M-Pesa Express</button>
                      <button className={`method-btn ${checkoutMethod === 'AIRTEL' ? 'active' : ''}`} onClick={() => setCheckoutMethod('AIRTEL')} style={{ flex: 1, padding: '10px', borderRadius: '8px', border: checkoutMethod === 'AIRTEL' ? '1px solid var(--accent)' : '1px solid var(--color-card-border)', background: checkoutMethod === 'AIRTEL' ? 'var(--color-card-bg)' : 'rgba(18, 18, 18, 0.02)', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s', color: 'var(--color-text-primary)' }}>Airtel Money</button>
                    </div>
                  </div>

                  <div className="cart-total-row">
                    <span>Total</span>
                    <span className="cart-total">KSh {cartTotal}</span>
                  </div>

                  {checkoutMethod === 'WHATSAPP' && (
                    <p style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', textAlign: 'center', margin: '8px 0 12px 0' }}>Checkout completes via WhatsApp</p>
                  )}

                  <button className="checkout-btn" onClick={handleCheckout}>
                    <span>{checkoutMethod === 'WHATSAPP' ? 'Order via WhatsApp' : 'Continue to Payment'}</span>
                    <ArrowRight size={16} />
                  </button>
                  <p className="shipping-note">Free shipping on orders over KSh 3000. Brewed fresh, shipped cold.</p>
                </div>
              </>
            ) : view === 'CHECKOUT' && !showDetails ? (
              <div className="cart-checkout-view" style={{ padding: '0 var(--space-md)', flex: 1, overflowY: 'auto' }}>
                {(() => {
                  if (checkoutMethod === 'MPESA') {
                    return (
                      <>
                        <div style={{ marginTop: 'var(--space-md)', marginBottom: 'var(--space-md)' }}>
                          <h3 style={{ fontSize: '1.4rem', fontWeight: 600, marginBottom: '8px' }}>M-Pesa Express</h3>
                          <p style={{ fontSize: '0.9rem', opacity: 0.7, lineHeight: 1.5 }}>Enter your Safaricom number. You will receive a prompt on your phone to complete the payment of <strong>KSh {cartTotal}</strong>.</p>
                        </div>
                        <MpesaCheckout amount={cartTotal} onSuccess={handlePaymentSuccess} onCancel={() => setView('CART')} />
                      </>
                    );
                  }
                  if (checkoutMethod === 'AIRTEL') {
                    return (
                      <>
                        <div style={{ marginTop: 'var(--space-md)', marginBottom: 'var(--space-md)' }}>
                          <h3 style={{ fontSize: '1.4rem', fontWeight: 600, marginBottom: '8px' }}>Airtel Money</h3>
                          <p style={{ fontSize: '0.9rem', opacity: 0.7, lineHeight: 1.5 }}>Enter your Airtel number. You will receive a prompt on your phone to complete the payment of <strong>KSh {cartTotal}</strong>.</p>
                        </div>
                        <AirtelCheckout amount={cartTotal} onSuccess={handlePaymentSuccess} onCancel={() => setView('CART')} />
                      </>
                    );
                  }
                  return null;
                })()}
              </div>
            ) : null}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}