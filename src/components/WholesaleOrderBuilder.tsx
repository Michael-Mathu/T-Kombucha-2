import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, MessageSquare, ArrowRight, Trash2 } from 'lucide-react';
import { useWholesaleCartStore } from '../store/useWholesaleCartStore';
import { useWholesaleAuthStore } from '../store/useWholesaleAuthStore';
import { sendMail, whatsappLink, newOrderCode } from '../utils/sendMail';
import './WholesaleOrderBuilder.css';

interface WholesaleOrderBuilderProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function WholesaleOrderBuilder({ isOpen, onClose }: WholesaleOrderBuilderProps) {
  const { items, updateQuantity, removeItem, total, clearCart } = useWholesaleCartStore();
  const partnerName = useWholesaleAuthStore((s) => s.partnerName);

  const cartTotal = total();

  const handleWhatsAppSubmit = () => {
    const code = newOrderCode();
    const itemList = items
      .map((item) => `${item.quantity}x ${item.name} (${item.variant})`)
      .join('\n');

    const message = `Wholesale order ${code} - ${partnerName}\n\n${itemList}\n\nTotal est: KSh ${cartTotal}\n\nPlease confirm delivery cycle.`;

    window.open(whatsappLink(message), '_blank', 'noopener');
    sendMail({
      subject: `Wholesale order ${code} from ${partnerName}`,
      'Order code': code,
      Partner: partnerName ?? undefined,
      'Order details': itemList,
      'Estimated total': `KSh ${cartTotal.toLocaleString('en-KE')}`,
      Received: new Date().toLocaleString('en-KE'),
    }).catch((e) => console.warn('Wholesale email not sent:', e.message));
    clearCart();
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            className="builder-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside 
            className="wholesale-builder frosted"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          >
            <div className="builder-header">
              <div className="header-info">
                <h2>Quick Order Builder</h2>
                <p>{items.length} product variants selected</p>
              </div>
              <button className="builder-close" onClick={onClose}>
                <X size={24} />
              </button>
            </div>

            <div className="builder-content">
              {items.length === 0 ? (
                <div className="builder-empty">
                  <div className="empty-circle">
                    <MessageSquare size={32} />
                  </div>
                  <h3>Your builder is empty</h3>
                  <p>Select cases or kegs from the catalog to begin your order request.</p>
                </div>
              ) : (
                <div className="builder-items">
                  {items.map((item) => (
                    <motion.div 
                      key={item.id} 
                      className="builder-item"
                      layout
                    >
                      <div className="item-swatch" style={{ background: item.color }} />
                      <div className="item-info">
                        <span className="item-name">{item.name}</span>
                        <span className="item-variant">{item.variant}</span>
                        <span className="item-price">KSh {item.price.toLocaleString()}</span>
                      </div>
                      
                      <div className="item-controls">
                        <div className="qty-toggle">
                          <button onClick={() => updateQuantity(item.id, -1)}><Minus size={14} /></button>
                          <span>{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, 1)}><Plus size={14} /></button>
                        </div>
                        <button className="item-delete" onClick={() => removeItem(item.id)}>
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="builder-footer">
                <div className="builder-total">
                  <span>Estimated Total</span>
                  <span className="total-amount">KSh {cartTotal.toLocaleString()}</span>
                </div>
                
                <button className="btn-accent whatsapp-submit" onClick={handleWhatsAppSubmit}>
                  <MessageSquare size={20} />
                  Submit via WhatsApp
                  <ArrowRight size={20} />
                </button>
                <p className="footer-note">A team member will confirm your delivery window within 2 hours.</p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
