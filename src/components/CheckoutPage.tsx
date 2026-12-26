import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, ChevronRight, ShoppingBag, MapPin, CheckCircle, Smartphone, MessageCircle, Send } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import MpesaCheckout from './MpesaCheckout';
import { mailKeyGet, sendMail, newOrderCode, whatsappLink, isEmail } from '../utils/sendMail';
import './CheckoutPage.css';

type Step = 'review' | 'details' | 'payment' | 'confirmation';
const STEP_ORDER: Step[] = ['review', 'details', 'payment', 'confirmation'];
type Method = 'ORDER' | 'WHATSAPP' | 'MPESA';

/* M-Pesa Express needs Daraja credentials and a database to confirm payments.
   Keep it off until both exist, otherwise customers can pay and see a failure. */
const MPESA_ENABLED = import.meta.env.VITE_ENABLE_MPESA === 'true';

/* Matches the delivery policy shown on the site */
const DELIVERY_FEE = 300;
const FREE_DELIVERY_OVER = 3000;

const ease = [0.23, 1, 0.32, 1] as const;
const fmt = (n: number) => n.toLocaleString('en-KE');

interface Placed {
  code: string;
  via: 'email' | 'whatsapp';
  phone: string;
  delivery: boolean;
  trackable: boolean;
  whatsapp: string;
}

export default function CheckoutPage() {
  const items = useCartStore((s) => s.items);
  const cartTotal = useCartStore((s) => s.cartTotal());
  const clearCart = useCartStore((s) => s.clearCart);
  const location = useLocation();
  const wantsWhatsApp = (location.state as { method?: string } | null)?.method === 'WHATSAPP';

  const [step, setStep] = useState<Step>('review');
  const [method, setMethod] = useState<Method>(wantsWhatsApp ? 'WHATSAPP' : MPESA_ENABLED ? 'MPESA' : 'ORDER');
  const [customer, setCustomer] = useState({ name: '', phone: '', email: '' });
  const [delivery, setDelivery] = useState({ address: '', city: 'Nairobi', notes: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [code] = useState(newOrderCode);
  const [sending, setSending] = useState(false);
  const [slow, setSlow] = useState(false);
  const [sendFailed, setSendFailed] = useState(false);
  const [receipt, setReceipt] = useState<string | null>(null);
  const [placed, setPlaced] = useState<Placed | null>(null);
  const inFlight = useRef(false);

  /* Fetch the mail key early so sending is quick */
  useEffect(() => {
    if (step === 'details' || step === 'payment') mailKeyGet().catch(() => {});
  }, [step]);

  const isDelivery = delivery.address.trim() !== '';
  const fee = isDelivery && cartTotal < FREE_DELIVERY_OVER ? DELIVERY_FEE : 0;
  const total = cartTotal + fee;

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

  const itemLines = items
    .map((i) => `${i.quantity} x ${i.name} (${i.packSize === '500ml' ? '500ml bottle' : '6-pack'}) = KSh ${fmt(i.price * i.quantity)}`)
    .join('\n');
  const where = isDelivery ? `${delivery.address.trim()}, ${delivery.city.trim()}` : 'Pickup';

  const orderText = (paidReceipt?: string | null) =>
    [
      `Té · Kombucha order ${code}`,
      '',
      itemLines,
      '',
      `Subtotal: KSh ${fmt(cartTotal)}`,
      `Delivery: KSh ${fmt(fee)}`,
      `Total: KSh ${fmt(total)}`,
      `Name: ${customer.name.trim()}`,
      `Phone: ${customer.phone.trim()}`,
      `Deliver to: ${where}`,
      delivery.notes.trim() ? `Notes: ${delivery.notes.trim()}` : '',
      paidReceipt ? `M-Pesa receipt: ${paidReceipt}` : '',
    ]
      .filter((line, i) => line !== '' || i === 1 || i === 3)
      .join('\n');

  const mailOrder = (payment: string, subject: string) =>
    sendMail({
      subject,
      'Order code': code,
      Name: customer.name.trim(),
      Phone: customer.phone.trim(),
      email: customer.email.trim() || undefined,
      'Order details': itemLines,
      Subtotal: `KSh ${fmt(cartTotal)}`,
      'Delivery fee': `KSh ${fmt(fee)}`,
      Total: `KSh ${fmt(total)}`,
      'Deliver to': where,
      Notes: delivery.notes.trim() || undefined,
      Payment: payment,
      Received: new Date().toLocaleString('en-KE'),
    });

  /* Second record, used by the tracking page when a database is connected */
  const saveOrder = async (paidReceipt?: string): Promise<boolean> => {
    try {
      const res = await fetch('/api/orders/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        keepalive: true,
        signal: AbortSignal.timeout ? AbortSignal.timeout(8000) : undefined,
        body: JSON.stringify({
          orderId: code,
          customer: { name: customer.name.trim(), phone: customer.phone.trim(), email: customer.email.trim() || undefined },
          delivery: isDelivery ? { address: delivery.address, city: delivery.city, notes: delivery.notes || undefined } : undefined,
          items: items.map((i) => ({ id: i.id, name: i.name, packSize: i.packSize, price: i.price, quantity: i.quantity })),
          total,
          payment: { method: method === 'ORDER' ? 'LATER' : method, transactionRef: paidReceipt },
        }),
      });
      const data = await res.json();
      return data.success === true && data.persisted === true;
    } catch {
      return false;
    }
  };

  const finish = (result: Placed) => {
    setPlaced(result);
    setStep('confirmation');
    clearCart();
  };

  /* The email is the order. If it does not go, the customer must know. */
  const sendOrder = async (paidReceipt?: string) => {
    if (inFlight.current) return;
    inFlight.current = true;
    setSending(true);
    setSendFailed(false);
    const slowTimer = setTimeout(() => setSlow(true), 6000);
    try {
      await mailOrder(
        paidReceipt ? `Paid by M-Pesa, receipt ${paidReceipt}` : 'To be arranged',
        `New order ${code} from ${customer.name.trim()}`
      );
      const trackable = await saveOrder(paidReceipt);
      finish({ code, via: 'email', phone: customer.phone.trim(), delivery: isDelivery, trackable, whatsapp: whatsappLink(orderText(paidReceipt)) });
    } catch (e) {
      console.warn('Order email not sent:', e instanceof Error ? e.message : e);
      setSendFailed(true);
    } finally {
      clearTimeout(slowTimer);
      setSlow(false);
      setSending(false);
      inFlight.current = false;
    }
  };

  const sendOnWhatsApp = () => {
    const link = whatsappLink(orderText());
    window.open(link, '_blank', 'noopener'); // must happen inside the click
    mailOrder('Arranging on WhatsApp', `WhatsApp order ${code} from ${customer.name.trim()}`)
      .catch((e) => console.warn('Order email not sent:', e.message));
    saveOrder();
    finish({ code, via: 'whatsapp', phone: customer.phone.trim(), delivery: isDelivery, trackable: false, whatsapp: link });
  };

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!customer.name.trim()) errs.name = 'Name is required';
    if (customer.phone.replace(/\D/g, '').length < 10) errs.phone = 'Enter a phone number, e.g. 0712 345 678';
    if (customer.email && !isEmail(customer.email)) errs.email = 'Invalid email';
    setErrors(errs);
    if (Object.keys(errs).length === 0) setStep('payment');
  };

  const stepIndicator = (s: Step, label: string, idx: number) => (
    <div className={`checkout-step-indicator ${step === s ? 'active' : ''} ${STEP_ORDER.indexOf(step) > idx ? 'done' : ''}`}>
      <span className="step-num">
        {STEP_ORDER.indexOf(step) > idx ? <CheckCircle size={14} /> : idx + 1}
      </span>
      <span className="step-label">{label}</span>
    </div>
  );

  const methods: { id: Method; label: string; icon: typeof Send }[] = [
    ...(MPESA_ENABLED ? [{ id: 'MPESA' as const, label: 'M-Pesa now', icon: Smartphone }] : []),
    { id: 'ORDER', label: 'Send order', icon: Send },
    { id: 'WHATSAPP', label: 'WhatsApp', icon: MessageCircle },
  ];

  const totals = (
    <>
      <div className="checkout-summary-line"><span>Subtotal</span><span>KSh {fmt(cartTotal)}</span></div>
      <div className="checkout-summary-line">
        <span>{isDelivery ? 'Delivery' : 'Pickup'}</span>
        <span>{fee === 0 ? 'Free' : `KSh ${fmt(fee)}`}</span>
      </div>
      <div className="checkout-total-row">
        <span>Total</span>
        <span className="checkout-total">KSh {fmt(total)}</span>
      </div>
    </>
  );

  const field = (
    id: string,
    label: string,
    value: string,
    onChange: (v: string) => void,
    props: React.InputHTMLAttributes<HTMLInputElement> = {},
    error?: string
  ) => (
    <div className="checkout-field" style={{ flex: 1 }}>
      <label htmlFor={id}>{label}</label>
      <input id={id} value={value} onChange={(e) => onChange(e.target.value)} className={error ? 'error' : ''} aria-invalid={!!error} {...props} />
      {error && <span className="field-error" role="alert">{error}</span>}
    </div>
  );

  const renderStep = () => {
    switch (step) {
      case 'review':
        return (
          <motion.div key="review" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, ease }}>
            <h2 className="checkout-section-title">Review your bag</h2>
            <ul className="checkout-items">
              {items.map((item) => (
                <li key={item.id} className="checkout-item">
                  <div className="checkout-item-swatch" style={{ background: item.color }} />
                  <div className="checkout-item-info">
                    <span className="checkout-item-name">{item.name}</span>
                    <span className="checkout-item-variant">{item.packSize} × {item.quantity}</span>
                  </div>
                  <span className="checkout-item-price">KSh {fmt(item.price * item.quantity)}</span>
                </li>
              ))}
            </ul>
            <div className="checkout-total-row">
              <span>Subtotal</span>
              <span className="checkout-total">KSh {fmt(cartTotal)}</span>
            </div>
            <p className="checkout-shipping-note">
              Nairobi delivery KSh {DELIVERY_FEE}, free over KSh {fmt(FREE_DELIVERY_OVER)}. Pickup is free.
            </p>
            <button className="checkout-next-btn" onClick={() => setStep('details')}>
              Continue to details
              <ChevronRight size={18} />
            </button>
          </motion.div>
        );

      case 'details':
        return (
          <motion.form key="details" method="post" noValidate onSubmit={handleDetailsSubmit} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, ease }}>
            <h2 className="checkout-section-title">Your details</h2>
            {field('co-name', 'Full name *', customer.name, (v) => setCustomer({ ...customer, name: v }), { autoComplete: 'name', placeholder: 'Your name' }, errors.name)}
            {field('co-phone', 'Phone number *', customer.phone, (v) => setCustomer({ ...customer, phone: v }), { type: 'tel', autoComplete: 'tel', placeholder: '0712 345 678' }, errors.phone)}
            {field('co-email', 'Email (optional)', customer.email, (v) => setCustomer({ ...customer, email: v }), { type: 'email', autoComplete: 'email', placeholder: 'you@email.com' }, errors.email)}

            <h2 className="checkout-section-title checkout-subtitle">
              <MapPin size={18} aria-hidden="true" /> Delivery (optional)
            </h2>
            <p className="checkout-hint">Leave blank for pickup.</p>
            {field('co-street', 'Street or area', delivery.address, (v) => setDelivery({ ...delivery, address: v }), { autoComplete: 'street-address', placeholder: 'Kimathi St, Nairobi CBD' })}
            <div className="checkout-field-row">
              {field('co-city', 'City', delivery.city, (v) => setDelivery({ ...delivery, city: v }))}
              {field('co-notes', 'Notes', delivery.notes, (v) => setDelivery({ ...delivery, notes: v }), { placeholder: 'Gate code, landmarks' })}
            </div>

            <div className="checkout-nav-row">
              <button type="button" className="checkout-back-btn" onClick={() => setStep('review')}>
                <ArrowLeft size={16} /> Back
              </button>
              <button type="submit" className="checkout-next-btn">
                Continue
                <ChevronRight size={18} />
              </button>
            </div>
          </motion.form>
        );

      case 'payment':
        return (
          <motion.div key="payment" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, ease }}>
            <h2 className="checkout-section-title">Send your order</h2>
            <p className="checkout-pay-for">
              For <strong>{customer.name}</strong> · {where}
            </p>
            <div className="checkout-summary">{totals}</div>

            {!receipt && (
              <div className="checkout-payment-methods" role="group" aria-label="How to send your order">
                {methods.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    className={`checkout-payment-btn ${method === id ? 'active' : ''}`}
                    onClick={() => { setMethod(id); setSendFailed(false); }}
                    aria-pressed={method === id}
                    disabled={sending}
                  >
                    <span className="payment-icon"><Icon size={18} strokeWidth={1.75} /></span>
                    <span className="payment-name">{label}</span>
                  </button>
                ))}
              </div>
            )}

            <div className="checkout-payment-body">
              {method === 'MPESA' && !receipt && (
                <MpesaCheckout
                  amount={total}
                  defaultPhone={customer.phone}
                  onSuccess={(r) => { setReceipt(r); sendOrder(r); }}
                  onCancel={() => setStep('details')}
                />
              )}

              {method === 'ORDER' && (
                <>
                  <p className="checkout-hint">
                    No payment is taken on this site. We'll contact you to confirm your order and arrange payment.
                  </p>
                  <button className="checkout-next-btn" onClick={() => sendOrder()} disabled={sending}>
                    {sending ? 'Sending your order…' : sendFailed ? 'Try again' : 'Send order'}
                    <Send size={16} />
                  </button>
                </>
              )}

              {method === 'MPESA' && receipt && (
                <>
                  <p className="checkout-hint">Payment received (receipt <strong>{receipt}</strong>). Do not pay again.</p>
                  <button className="checkout-next-btn" onClick={() => sendOrder(receipt)} disabled={sending}>
                    {sending ? 'Sending your order…' : 'Send order details'}
                    <Send size={16} />
                  </button>
                </>
              )}

              {method === 'WHATSAPP' && (
                <>
                  <p className="checkout-hint">
                    We'll open WhatsApp with your order written out. Press send there to complete it.
                  </p>
                  <button className="checkout-next-btn" onClick={sendOnWhatsApp}>
                    Open WhatsApp
                    <MessageCircle size={16} />
                  </button>
                </>
              )}

              {slow && <p className="checkout-hint" role="status">Still sending, please keep this page open.</p>}

              {sendFailed && (
                <div className="checkout-send-error" role="alert">
                  <p><strong>Your order has not reached us yet.</strong> Send it on WhatsApp instead, or try again.</p>
                  <a className="btn-outline" href={whatsappLink(orderText(receipt))} target="_blank" rel="noopener noreferrer">
                    <MessageCircle size={16} /> Send order on WhatsApp
                  </a>
                </div>
              )}

              <p className="checkout-privacy">Your details are emailed to us through Web3Forms and only used for your order.</p>
            </div>

            <button type="button" className="checkout-back-btn" onClick={() => setStep('details')} disabled={sending}>
              <ArrowLeft size={16} /> Back
            </button>
          </motion.div>
        );

      case 'confirmation':
        if (!placed) return null;
        return (
          <motion.div key="confirmation" className="checkout-confirmation" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, ease }}>
            <div className="confirmation-icon">
              <CheckCircle size={56} strokeWidth={1.5} />
            </div>
            <h2>{placed.via === 'email' ? 'Order sent' : 'Nearly there'}</h2>
            <p className="confirmation-id">Order {placed.code}</p>
            <p className="confirmation-desc">
              {placed.via === 'email'
                ? `Thank you. We'll contact you on ${placed.phone} to confirm ${placed.delivery ? 'delivery' : 'pickup'} and payment.`
                : 'Press send in WhatsApp to complete your order.'}
            </p>
            <div className="confirmation-actions">
              {placed.via === 'whatsapp' && (
                <a href={placed.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-accent">Open WhatsApp again</a>
              )}
              {placed.trackable && <Link to={`/order/${placed.code}`} className="btn-accent">Track your order</Link>}
              <Link to="/" className="btn-outline">Back to home</Link>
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
        {stepIndicator('payment', 'Send', 2)}
        <div className="step-connector" />
        {stepIndicator('confirmation', 'Done', 3)}
      </div>

      <main className="checkout-main">
        {renderStep()}
      </main>
    </div>
  );
}
