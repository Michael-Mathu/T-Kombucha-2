import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, ChevronRight, ShoppingBag, MapPin, CreditCard, CheckCircle, Smartphone, MessageCircle } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import MpesaCheckout from './MpesaCheckout';
import AirtelCheckout from './AirtelCheckout';
import { BRAND } from '../data/brand';
import './CheckoutPage.css';

type Step = 'review' | 'details' | 'payment' | 'confirmation';
const STEP_ORDER: Step[] = ['review', 'details', 'payment', 'confirmation'];

interface CustomerDetails {
  name: string;
  phone: string;
  email: string;
}

interface DeliveryDetails {
  address: string;
  city: string;
  notes: string;
}

const ease = [0.23, 1, 0.32, 1] as const;

export default function CheckoutPage() {
  const items = useCartStore((s) => s.items);
  const cartTotal = useCartStore((s) => s.cartTotal());
  const clearCart = useCartStore((s) => s.clearCart);

  const [step, setStep] = useState<Step>('review');
  const [paymentMethod, setPaymentMethod] = useState<'MPESA' | 'AIRTEL' | 'WHATSAPP'>('MPESA');
  const [customer, setCustomer] = useState<CustomerDetails>({ name: '', phone: '', email: '' });
  const [delivery, setDelivery] = useState<DeliveryDetails>({ address: '', city: 'Nairobi', notes: '' });
  const [orderId, setOrderId] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Redirect to home if cart is empty
  if (items.length === 0 && step !== 'confirmation') {
    return (
      <div className="checkout-page">
        <div className="checkout-empty">
          <ShoppingBag size={48} strokeWidth={1} />
          <h2>Your bag is empty</h2>
          <p>Add some flavours to get started.</p>
          <Link to="/#shop" className="btn-accent">Shop flavours</Link>
        </div>
      </div>
    );
  }

  const validateDetails = () => {
    const errs: Record<string, string> = {};
    if (!customer.name.trim()) errs.name = 'Name is required';
    const phoneClean = customer.phone.replace(/\D/g, '');
    if (phoneClean.length < 10) errs.phone = 'Valid phone number required';
    if (customer.email && !/\S+@\S+\.\S+/.test(customer.email)) errs.email = 'Invalid email';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleDetailsSubmit = () => {
    if (validateDetails()) {
      setStep('payment');
    }
  };

  /* WhatsApp order: open the chat with the order text, then record the order */
  const handleWhatsAppOrder = () => {
    const itemList = items
      .map((i) => `- ${i.quantity}x ${i.name} (${i.packSize === '500ml' ? '500ml bottle' : '6-pack'}) @ KSh ${i.price} each`)
      .join('%0A');
    const where = delivery.address
      ? `%0ADelivery: ${encodeURIComponent(delivery.address + ', ' + delivery.city)}`
      : '%0APickup';
    const message = `Té · Kombucha order for ${encodeURIComponent(customer.name)}:%0A%0A${itemList}%0A%0ATotal: KSh ${cartTotal}${where}%0APhone: ${encodeURIComponent(customer.phone)}`;
    const cleanPhone = BRAND.whatsapp.replace(/\D/g, '');
    window.open(`https://wa.me/${cleanPhone}?text=${message}`, '_blank', 'noopener');
    handleCreateOrder();
  };

  const handleCreateOrder = async (receiptNumber?: string) => {
    const orderPayload = {
      customer: {
        name: customer.name,
        phone: customer.phone,
        email: customer.email || undefined,
      },
      delivery: delivery.address ? {
        address: delivery.address,
        city: delivery.city,
        notes: delivery.notes || undefined,
      } : undefined,
      items: items.map(i => ({
        id: i.id,
        name: i.name,
        packSize: i.packSize,
        price: i.price,
        quantity: i.quantity,
      })),
      total: cartTotal,
      payment: {
        method: paymentMethod,
        status: paymentMethod === 'WHATSAPP' ? 'pending' : 'success',
        receiptNumber: receiptNumber || undefined,
      },
    };

    try {
      const res = await fetch('/api/orders/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload),
      });
      const data = await res.json();
      if (data.success) {
        setOrderId(data.orderId);
        setStep('confirmation');
        clearCart();
      } else {
        // Fallback: generate a local order ID anyway
        setOrderId(`TK${Date.now().toString().slice(-6)}`);
        setStep('confirmation');
        clearCart();
      }
    } catch {
      // Offline fallback
      setOrderId(`TK${Date.now().toString().slice(-6)}`);
      setStep('confirmation');
      clearCart();
    }
  };

  const handlePaymentSuccess = (receiptNumber?: string) => {
    // Details were collected first, so a successful payment completes the order
    handleCreateOrder(receiptNumber);
  };

  const stepIndicator = (s: Step, label: string, idx: number) => (
    <div className={`checkout-step-indicator ${step === s ? 'active' : ''} ${STEP_ORDER.indexOf(step) > idx ? 'done' : ''}`}>
      <span className="step-num">
        {STEP_ORDER.indexOf(step) > idx ? <CheckCircle size={14} /> : idx + 1}
      </span>
      <span className="step-label">{label}</span>
    </div>
  );

  const renderStep = () => {
    switch (step) {
      case 'review':
        return (
          <motion.div
            key="review"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, ease }}
          >
            <h2 className="checkout-section-title">Review your bag</h2>
            <ul className="checkout-items">
              {items.map((item) => (
                <li key={item.id} className="checkout-item">
                  <div className="checkout-item-swatch" style={{ background: item.color }} />
                  <div className="checkout-item-info">
                    <span className="checkout-item-name">{item.name}</span>
                    <span className="checkout-item-variant">{item.packSize} × {item.quantity}</span>
                  </div>
                  <span className="checkout-item-price">KSh {item.price * item.quantity}</span>
                </li>
              ))}
            </ul>

            <div className="checkout-total-row">
              <span>Subtotal</span>
              <span className="checkout-total">KSh {cartTotal}</span>
            </div>
            <p className="checkout-shipping-note">
              Free delivery in Nairobi on orders over KSh 3,000
            </p>

            <button className="checkout-next-btn" onClick={() => setStep('details')}>
              Continue to details
              <ChevronRight size={18} />
            </button>
          </motion.div>
        );

      case 'details':
        return (
          <motion.div
            key="details"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, ease }}
          >
            <h2 className="checkout-section-title">Your details</h2>

            <div className="checkout-field">
              <label>Full Name *</label>
              <input
                type="text"
                placeholder="Your name"
                value={customer.name}
                onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                className={errors.name ? 'error' : ''}
              />
              {errors.name && <span className="field-error">{errors.name}</span>}
            </div>

            <div className="checkout-field">
              <label>Phone Number *</label>
              <input
                type="tel"
                placeholder="0712 345 678"
                value={customer.phone}
                onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                className={errors.phone ? 'error' : ''}
              />
              {errors.phone && <span className="field-error">{errors.phone}</span>}
            </div>

            <div className="checkout-field">
              <label>Email (optional)</label>
              <input
                type="email"
                placeholder="you@email.com"
                value={customer.email}
                onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                className={errors.email ? 'error' : ''}
              />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>

            <h2 className="checkout-section-title" style={{ marginTop: '32px' }}>
              <MapPin size={16} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '6px' }} />
              Delivery address (optional)
            </h2>
            <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: '12px' }}>
              Leave blank for pickup.
            </p>

            <div className="checkout-field">
              <label>Street / Area</label>
              <input
                type="text"
                placeholder="Kimathi St, Nairobi CBD"
                value={delivery.address}
                onChange={(e) => setDelivery({ ...delivery, address: e.target.value })}
              />
            </div>

            <div className="checkout-field-row">
              <div className="checkout-field" style={{ flex: 1 }}>
                <label>City</label>
                <input
                  type="text"
                  value={delivery.city}
                  onChange={(e) => setDelivery({ ...delivery, city: e.target.value })}
                />
              </div>
              <div className="checkout-field" style={{ flex: 1 }}>
                <label>Notes</label>
                <input
                  type="text"
                  placeholder="Gate code, landmarks"
                  value={delivery.notes}
                  onChange={(e) => setDelivery({ ...delivery, notes: e.target.value })}
                />
              </div>
            </div>

            <div className="checkout-nav-row">
              <button className="checkout-back-btn" onClick={() => setStep('review')}>
                <ArrowLeft size={16} /> Back
              </button>
              <button className="checkout-next-btn" onClick={handleDetailsSubmit}>
                Continue to payment
                <ChevronRight size={18} />
              </button>
            </div>
          </motion.div>
        );

      case 'payment':
        return (
          <motion.div
            key="payment"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, ease }}
          >
            <h2 className="checkout-section-title">
              <CreditCard size={16} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '6px' }} />
              Payment method
            </h2>
            <p className="checkout-pay-for">
              For <strong>{customer.name}</strong> · <strong>KSh {cartTotal.toLocaleString('en-KE')}</strong>
            </p>

            <div className="checkout-payment-methods">
              <button
                className={`checkout-payment-btn ${paymentMethod === 'MPESA' ? 'active' : ''}`}
                onClick={() => setPaymentMethod('MPESA')}
              >
                <span className="payment-icon"><Smartphone size={18} strokeWidth={1.75} /></span>
                <span className="payment-name">M-Pesa</span>
              </button>
              <button
                className={`checkout-payment-btn ${paymentMethod === 'AIRTEL' ? 'active' : ''}`}
                onClick={() => setPaymentMethod('AIRTEL')}
              >
                <span className="payment-icon"><Smartphone size={18} strokeWidth={1.75} /></span>
                <span className="payment-name">Airtel Money</span>
              </button>
              <button
                className={`checkout-payment-btn ${paymentMethod === 'WHATSAPP' ? 'active' : ''}`}
                onClick={() => setPaymentMethod('WHATSAPP')}
              >
                <span className="payment-icon"><MessageCircle size={18} strokeWidth={1.75} /></span>
                <span className="payment-name">WhatsApp Order</span>
              </button>
            </div>

            <div className="checkout-payment-body">
              {paymentMethod === 'MPESA' && (
                <MpesaCheckout
                  amount={cartTotal}
                  defaultPhone={customer.phone}
                  onSuccess={handlePaymentSuccess}
                  onCancel={() => setStep('details')}
                />
              )}
              {paymentMethod === 'AIRTEL' && (
                <AirtelCheckout
                  amount={cartTotal}
                  defaultPhone={customer.phone}
                  onSuccess={handlePaymentSuccess}
                  onCancel={() => setStep('details')}
                />
              )}
              {paymentMethod === 'WHATSAPP' && (
                <div className="checkout-whatsapp">
                  <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '12px' }}>
                    We'll open WhatsApp with your order ready to send. No payment is taken here.
                  </p>
                  <button className="checkout-next-btn" onClick={handleWhatsAppOrder}>
                    Send order on WhatsApp
                    <ChevronRight size={18} />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        );

      case 'confirmation':
        return (
          <motion.div
            key="confirmation"
            className="checkout-confirmation"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease }}
          >
            <div className="confirmation-icon">
              <CheckCircle size={56} strokeWidth={1.5} />
            </div>
            <h2>Order placed</h2>
            <p className="confirmation-id">Order #{orderId}</p>
            <p className="confirmation-desc">
              Thank you. We'll confirm your order and get your bottles packed cold.
            </p>
            <div className="confirmation-actions">
              <Link to={`/order/${orderId}`} className="btn-accent">
                Track Your Order
              </Link>
              <Link to="/" className="btn-outline" style={{ marginTop: '8px' }}>
                Back to Home
              </Link>
            </div>
          </motion.div>
        );
    }
  };

  return (
    <div className="checkout-page">
      <div className="checkout-header">
        <Link to="/" className="checkout-logo">
          <img src="/logo.png" alt="Té · Kombucha" className="checkout-logo-img logo-on-light" width="52" height="38" />
          <img src="/logo-light.png" alt="" aria-hidden="true" className="checkout-logo-img logo-on-dark" width="52" height="38" />
        </Link>
      </div>

      <div className="checkout-steps">
        {stepIndicator('review', 'Bag', 0)}
        <div className="step-connector" />
        {stepIndicator('details', 'Details', 1)}
        <div className="step-connector" />
        {stepIndicator('payment', 'Pay', 2)}
        <div className="step-connector" />
        {stepIndicator('confirmation', 'Done', 3)}
      </div>

      <main className="checkout-main">
        {renderStep()}
      </main>
    </div>
  );
}