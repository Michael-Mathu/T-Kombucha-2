import { motion } from 'framer-motion';
import { Lock, ArrowRight } from 'lucide-react';
import './Wholesale.css';

export default function Wholesale() {
  return (
    <section className="wholesale-section" id="wholesale">
      <div className="container">
        <div className="wholesale-grid">
          <motion.div 
            className="wholesale-content"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="section-tag">Partnerships</span>
            <h2 className="section-title">Bring the Ritual to Your Space</h2>
            <p className="text-body">
              Join our network of curated stockists, studios, and spaces. We offer custom distribution, bulk kegging, and exclusive partner pricing.
            </p>
            
            <div className="wholesale-features">
              <div className="w-feature">
                <span className="w-icon">✦</span>
                <span>Custom Cold-Chain Logistics</span>
              </div>
              <div className="w-feature">
                <span className="w-icon">✦</span>
                <span>Small-Batch Keg Program</span>
              </div>
              <div className="w-feature">
                <span className="w-icon">✦</span>
                <span>Wholesale Wellness Pricing</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="wholesale-gate"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="gate-card frosted">
              <div className="gate-header">
                <Lock size={20} opacity={0.4} />
                <h3>future supplier / distributor</h3>
              </div>
              <p>Enter your access ID to unlock the distribution engine.</p>
              
              <div className="gate-form">
                <input type="text" placeholder="Access ID" className="gate-input" />
                <button className="gate-btn">
                  <span>Enter Engine</span>
                  <ArrowRight size={16} />
                </button>
              </div>
              
              <a href="mailto:wholesale@tekombucha.com" className="gate-link">
                Join the Network
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
