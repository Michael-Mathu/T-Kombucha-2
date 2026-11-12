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
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="fulfillment-col">
            <Truck className="fulfillment-icon" size={24} strokeWidth={1.5} aria-hidden="true" />
            <div>
              <h3 className="fulfillment-title">Nairobi delivery</h3>
              <p className="fulfillment-text">
                <strong>KSh 300</strong> flat, or <strong>free over KSh 3,000</strong>. Free pickup at our Nairobi brewery.
              </p>
            </div>
          </div>

          <div className="fulfillment-col">
            <MessageSquare className="fulfillment-icon" size={24} strokeWidth={1.5} aria-hidden="true" />
            <div>
              <h3 className="fulfillment-title">Events and bulk</h3>
              <p className="fulfillment-text">
                Planning an event?{' '}
                <a
                  href={`https://wa.me/${cleanPhone}?text=Hello,%20I'd%20like%20to%20ask%20about%20a%20bulk%20order.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fulfillment-link"
                >
                  Message us on WhatsApp
                </a>{' '}
                for partner pricing.
              </p>
            </div>
          </div>

          <div className="fulfillment-col">
            <Snowflake className="fulfillment-icon" size={24} strokeWidth={1.5} aria-hidden="true" />
            <div>
              <h3 className="fulfillment-title">Keep it cold</h3>
              <p className="fulfillment-text">
                Raw and live. Refrigerate under <strong>4°C</strong> and drink within <strong>30 days</strong>.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
