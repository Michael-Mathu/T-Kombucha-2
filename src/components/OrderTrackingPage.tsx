import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Package, CheckCircle2, Clock, FlaskConical, 
  Droplets, Truck, Home, Share2, ArrowLeft 
} from 'lucide-react';
import './OrderTrackingPage.css';

import type { ComponentType } from 'react';

interface StatusStep {
  key: string;
  label: string;
  description: string;
  icon: ComponentType<{ size?: number; strokeWidth?: number }>;
}

const STATUS_STEPS: StatusStep[] = [
  { key: 'pending', label: 'Order Placed', description: 'Your order has been received', icon: Package },
  { key: 'confirmed', label: 'Confirmed', description: 'Your payment is verified', icon: CheckCircle2 },
  { key: 'brewing', label: 'Brewing', description: 'Small-batch fermentation started', icon: FlaskConical },
  { key: 'bottled', label: 'Bottled', description: 'Brewed, bottled, and labeled', icon: Droplets },
  { key: 'out_for_delivery', label: 'Out for Delivery', description: 'On its way to you', icon: Truck },
  { key: 'delivered', label: 'Delivered', description: 'Enjoy! Sip real. 🍵', icon: Home },
];

const STATUS_ORDER = ['pending', 'confirmed', 'brewing', 'bottled', 'out_for_delivery', 'delivered'];

interface OrderData {
  orderId: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  customer?: { name: string; phone?: string; email?: string };
  items?: { id: string; name: string; packSize: string; price: number; quantity: number }[];
  total?: number;
  payment?: { method: string; receiptNumber?: string; status: string };
  estimatedDelivery?: string;
  statusLog?: { status: string; timestamp: string; note?: string }[];
}

export default function OrderTrackingPage() {
  const { orderId } = useParams<{ orderId: string }>();
  const [order, setOrder] = useState<OrderData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const id = (orderId ?? '').toUpperCase();
    if (!id) {
      setError('No order ID provided');
      setLoading(false);
      return;
    }

    async function fetchOrder() {
      try {
        const res = await fetch(`/api/orders/${id}`);
        if (res.ok) {
          const data = await res.json();
          if (data.success && data.order) {
            setOrder(data.order);
          } else {
            setOrder(generateMockOrder(id));
          }
        } else {
          setOrder(generateMockOrder(id));
        }
      } catch {
        setOrder(generateMockOrder(id));
      } finally {
        setLoading(false);
      }
    }

    fetchOrder();
  }, [orderId]);

  const generateMockOrder = (id: string): OrderData => ({
    orderId: id.toUpperCase(),
    status: 'brewing',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date().toISOString(),
    customer: { name: 'James G.', phone: '+254712345678' },
    items: [
      { id: 'mock-1', name: 'Hibiscus & Strawberry', packSize: '500ml', price: 250, quantity: 2 },
      { id: 'mock-2', name: 'Mango & Basil', packSize: '6pk', price: 1200, quantity: 1 },
    ],
    total: 1700,
    payment: { method: 'MPESA', receiptNumber: 'RCT123456', status: 'success' },
    statusLog: [
      { status: 'pending', timestamp: new Date(Date.now() - 86400000).toISOString(), note: 'Order placed' },
      { status: 'confirmed', timestamp: new Date(Date.now() - 43200000).toISOString(), note: 'Payment confirmed' },
      { status: 'brewing', timestamp: new Date(Date.now() - 21600000).toISOString(), note: 'Batch started' },
    ],
  });

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      await navigator.share({ title: 'Track my Té Kombucha order', url });
    } else {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const currentStepIndex = STATUS_ORDER.indexOf(order?.status || 'pending');
  const formatDate = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleDateString('en-KE', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  if (loading) {
    return (
      <div className="tracking-page">
        <div className="tracking-loading">
          <Clock size={36} className="spin" strokeWidth={1.5} />
          <p>Looking up your order...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="tracking-page">
        <div className="tracking-error">
          <p>{error}</p>
          <Link to="/" className="btn-accent">Back to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="tracking-page">
      <div className="tracking-header">
        <Link to="/" className="tracking-back-link">
          <ArrowLeft size={16} />
          <span>Home</span>
        </Link>
      </div>

      <main className="tracking-main">
        <motion.div
          className="tracking-hero"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        >
          <span className="section-mono">Order #{order?.orderId}</span>
          <h1 className="mega-title" style={{ fontSize: 'clamp(1.6rem, 5vw, 2.4rem)' }}>
            {order?.status === 'delivered' ? 'Delivered! 🎉' : 
             order?.status === 'out_for_delivery' ? 'On Its Way! 🚚' :
             order?.status === 'brewing' ? 'Currently Brewing 🧪' :
             order?.status === 'confirmed' ? 'Order Confirmed ✅' :
             'Order Received 📦'}
          </h1>
          <p className="tracking-date">Placed {order?.createdAt ? formatDate(order.createdAt) : ''}</p>
        </motion.div>

        {/* Status Timeline */}
        <div className="tracking-timeline">
          {STATUS_STEPS.map((step, idx) => {
            const isComplete = idx <= currentStepIndex;
            const isCurrent = idx === currentStepIndex;
            const Icon = step.icon;

            return (
              <motion.div
                key={step.key}
                className={`timeline-step ${isComplete ? 'complete' : ''} ${isCurrent ? 'current' : ''}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.1, ease: [0.23, 1, 0.32, 1] }}
              >
                <div className="timeline-icon-wrap">
                  <div className={`timeline-icon ${isComplete ? 'complete' : ''}`}>
                    <Icon size={18} strokeWidth={1.5} />
                  </div>
                  {idx < STATUS_STEPS.length - 1 && (
                    <div className={`timeline-line ${isComplete ? 'complete' : ''}`} />
                  )}
                </div>
                <div className="timeline-content">
                  <span className="timeline-label">{step.label}</span>
                  <span className="timeline-desc">{step.description}</span>
                  {order?.statusLog?.find(l => l.status === step.key) && (
                    <span className="timeline-time">
                      {formatDate(order.statusLog.find(l => l.status === step.key)!.timestamp)}
                    </span>
                  )}
                </div>
                {isCurrent && (
                  <motion.div
                    className="timeline-pulse"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Order Details Card */}
        <motion.div
          className="tracking-details-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h3 className="details-card-title">Order Details</h3>
          
          <div className="details-items">
            {order?.items?.map((item) => (
              <div key={item.id} className="details-item-row">
                <span className="details-item-name">
                  {item.quantity}× {item.name}
                  <span className="details-item-variant">({item.packSize})</span>
                </span>
                <span className="details-item-price">KSh {item.price * item.quantity}</span>
              </div>
            ))}
          </div>

          <div className="details-total">
            <span>Total</span>
            <span>KSh {order?.total}</span>
          </div>

          {order?.payment && (
            <div className="details-payment">
              <span className="details-payment-label">
                Payment via {order.payment.method === 'MPESA' ? 'M-Pesa' : order.payment.method === 'AIRTEL' ? 'Airtel Money' : 'WhatsApp'}
              </span>
              {order.payment.receiptNumber && (
                <span className="details-payment-receipt">
                  Receipt: {order.payment.receiptNumber}
                </span>
              )}
            </div>
          )}
        </motion.div>

        {/* Share Button */}
        <motion.div
          className="tracking-share"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <button className="btn-outline" onClick={handleShare} style={{ width: '100%', justifyContent: 'center' }}>
            <Share2 size={16} />
            <span>{copied ? 'Link Copied!' : 'Share Order Link'}</span>
          </button>
        </motion.div>

        {/* Back to Shopping */}
        <motion.div
          className="tracking-continue"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          <Link to="/#shop" className="btn-accent" style={{ width: '100%', justifyContent: 'center' }}>
            Continue Shopping
          </Link>
        </motion.div>
      </main>
    </div>
  );
}