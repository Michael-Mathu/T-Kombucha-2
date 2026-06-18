import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, ChevronRight, ShoppingBag, MapPin, CreditCard, CheckCircle } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import MpesaCheckout from './MpesaCheckout';
import AirtelCheckout from './AirtelCheckout';
import './CheckoutPage.css';

type Step = 'review' | 'payment' | 'details' | 'confirmation';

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
          <h2>Your cold-box is empty</h2>
          <p>Add some flavours to get started.</p>
          <Link to="/#shop" className="btn-accent">Browse Flavours</Link>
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
      // After details, create the order and go to confirmation
      handleCreateOrder();
    }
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
        status: 'success',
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

  const handlePaymentSuccess = (_receiptNumber?: string) => {
    // Payment done, now ask for details
    setStep('details');
  };

  const stepIndicator = (s: Step, label: string, idx: number) => (
    <div className={`checkout-step-indicator ${step === s ? 'active' : ''} ${['review', 'payment', 'details', 'confirmation'].indexOf(step) > idx ? 'done' : ''}`}>
      <span className="step-num">
        {['review', 'payment', 'details', 'confirmation'].indexOf(step) > idx ? <CheckCircle size={14} /> : idx + 1}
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
            <h2 className="checkout-section-title">Review Your Cold-Box</h2>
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
              Free shipping on orders over KSh 3,000
            </p>

            <button className="checkout-next-btn" onClick={() => setStep('payment')}>
              Continue to Payment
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
            <h2 className="checkout-section-title">Your Details</h2>

            <div className="checkout-field">
              <label>Full Name *</label>
              <input
                type="text"
                placeholder="James Gatihi"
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
                placeholder="james@te-kombucha.com"
                value={customer.email}
                onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                className={errors.email ? 'error' : ''}
              />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>

            <h2 className="checkout-section-title" style={{ marginTop: '32px' }}>
              <MapPin size={16} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '6px' }} />
              Delivery Address (optional)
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
              <button className="checkout-back-btn" onClick={() => setStep('payment')}>
                <ArrowLeft size={16} /> Back
              </button>
              <button className="checkout-next-btn" onClick={handleDetailsSubmit}>
                Confirm Order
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
              Payment Method
            </h2>

            <div className="checkout-payment-methods">
              <button
                className={`checkout-payment-btn ${paymentMethod === 'MPESA' ? 'active' : ''}`}
                onClick={() => setPaymentMethod('MPESA')}
              >
                <span className="payment-icon">💚</span>
                <span className="payment-name">M-Pesa</span>
              </button>
              <button
                className={`checkout-payment-btn ${paymentMethod === 'AIRTEL' ? 'active' : ''}`}
                onClick={() => setPaymentMethod('AIRTEL')}
              >
                <span className="payment-icon">🔴</span>
                <span className="payment-name">Airtel Money</span>
              </button>
              <button
                className={`checkout-payment-btn ${paymentMethod === 'WHATSAPP' ? 'active' : ''}`}
                onClick={() => setPaymentMethod('WHATSAPP')}
              >
                <span className="payment-icon">💬</span>
                <span className="payment-name">WhatsApp Order</span>
              </button>
            </div>

            <div className="checkout-payment-body">
              {paymentMethod === 'MPESA' && (
                <MpesaCheckout
                  amount={cartTotal}
                  onSuccess={handlePaymentSuccess}
                  onCancel={() => setStep('review')}
                />
              )}
              {paymentMethod === 'AIRTEL' && (
                <AirtelCheckout
                  amount={cartTotal}
                  onSuccess={handlePaymentSuccess}
                  onCancel={() => setStep('review')}
                />
              )}
              {paymentMethod === 'WHATSAPP' && (
                <div className="checkout-whatsapp">
                  <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '12px' }}>
                    We'll open WhatsApp with your order details. No payment is taken here.
                  </p>
                  <button className="checkout-next-btn" onClick={() => setStep('details')}>
                    Continue to Details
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
            <h2>Order Placed!</h2>
            <p className="confirmation-id">Order #{orderId}</p>
            <p className="confirmation-desc">
              Thank you for your order. We'll start brewing your batch shortly.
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
          <span className="section-mono">Té · Kombucha</span>
        </Link>
      </div>

      <div className="checkout-steps">
        {stepIndicator('review', 'Cart', 0)}
        <div className="step-connector" />
        {stepIndicator('payment', 'Pay', 1)}
        <div className="step-connector" />
        {stepIndicator('details', 'Details', 2)}
        <div className="step-connector" />
        {stepIndicator('confirmation', 'Done', 3)}
      </div>

      <main className="checkout-main">
        {renderStep()}
      </main>
    </div>
  );
}