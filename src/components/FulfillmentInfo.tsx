import { motion } from 'framer-motion';
import { Truck, MessageSquare, Snowflake } from 'lucide-react';
import { BRAND } from '../data/brand';
import './FulfillmentInfo.css';

export default function FulfillmentInfo() {
  const cleanPhone = BRAND.whatsapp.replace(/\D/g, '');

  return (
    <section className="fulfillment-section" id="fulfillment">
      <div className="container">
        <motion.div 
          className="fulfillment-grid"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        >
          {/* Column 1: Delivery */}
          <div className="fulfillment-col">
            <div className="fulfillment-icon-wrap">
              <Truck size={24} strokeWidth={1.5} />
            </div>
            <h3 className="fulfillment-title">Nairobi Delivery</h3>
            <p className="fulfillment-text">
              KSh 300 flat rate or free over KSh 3000. Free self-pickup available at our Nairobi brewery.
            </p>
          </div>

          {/* Column 2: Wholesale */}
          <div className="fulfillment-col">
            <div className="fulfillment-icon-wrap">
              <MessageSquare size={24} strokeWidth={1.5} />
            </div>
            <h3 className="fulfillment-title">Wholesale & Bulk</h3>
            <p className="fulfillment-text">
              Planning an event or bulk order?{' '}
              <a 
                href={`https://wa.me/${cleanPhone}?text=Hello,%20I'd%20like%20to%20inquire%20about%20wholesale%20kombucha.`}
                target="_blank"
                rel="noopener noreferrer"
                className="fulfillment-link"
              >
                Chat with our Concierge
              </a>{' '}
              for partner pricing.
            </p>
          </div>

          {/* Column 3: Freshness */}
          <div className="fulfillment-col">
            <div className="fulfillment-icon-wrap">
              <Snowflake size={24} strokeWidth={1.5} />
            </div>
            <h3 className="fulfillment-title">Keep It Cold</h3>
            <p className="fulfillment-text">
              Raw & live kombucha. Keep refrigerated under 4°C, best enjoyed within 30 days.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
