import { motion } from 'framer-motion';

import { Activity, Clock, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRODUCTS, COMING_SOON } from '../data/products';

import './BatchTracker.css';



export default function BatchTracker() {
  return (
    <section className="batch-tracker-section" id="batches">
      <div className="container">
        {/* Section 1: Live Brew Status */}
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-badge">Live Status</span>
          <h2 className="section-title">Current Brews</h2>
          <p className="section-subtitle">Real-time data from the primary fermenters.</p>
        </motion.div>

        <div className="brew-status-grid">
          {PRODUCTS.map((product, i) => (
            <motion.div 
              key={product.id}
              className="brew-card"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="brew-card-header">
                <div className="flavor-indicator" style={{ backgroundColor: product.color }} />
                <h3>{product.name}</h3>
              </div>
              
              <div className="brew-stats">
                <div className="stat-row">
                  <Activity size={16} />
                  <span>Days in Primary:</span>
                  <span className="stat-val">{product.batchStatus.daysInPrimary}</span>
                </div>
                <div className="stat-row">
                  <Clock size={16} />
                  <span>Est. Bottling:</span>
                  <span className="stat-val">{product.batchStatus.bottlingDate}</span>
                </div>
              </div>

              <div className="brew-progress-wrap">
                <div className="progress-label" id={`progress-label-${product.id}`}>Fermentation Progress</div>
                <div 
                  className="progress-bar-bg"
                  role="progressbar"
                  aria-labelledby={`progress-label-${product.id}`}
                  aria-valuenow={Math.round((product.batchStatus.daysInPrimary / 21) * 100)}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <motion.div 
                    className="progress-bar-fill"
                    style={{ backgroundColor: product.color }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${(product.batchStatus.daysInPrimary / 21) * 100}%` }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                  >
                    <span className="sr-only">{Math.round((product.batchStatus.daysInPrimary / 21) * 100)}%</span>
                  </motion.div>
                </div>
                <div className="progress-percent" aria-hidden="true">
                  {Math.round((product.batchStatus.daysInPrimary / 21) * 100)}%
                </div>
              </div>
            </motion.div>
          ))}

          {/* Coming Soon Teaser */}
          <motion.div 
            className="brew-card teaser"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <div className="teaser-header">
              <Sparkles size={20} className="teaser-icon" />
              <span>Next Experimental Batch</span>
            </div>
            <h3>{COMING_SOON.name}</h3>
            <p className="teaser-desc">{COMING_SOON.description}</p>
            <div className="teaser-meta">
              <span className="teaser-tag">{COMING_SOON.flavorProfile}</span>
              <span className="teaser-eta">ETA: {COMING_SOON.eta}</span>
            </div>
          </motion.div>
        </div>

        <motion.div 
          className="events-cta"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <div className="cta-box">
            <span className="section-badge">Community</span>
            <h3>Join our upcoming tastings</h3>
            <p>We host pop-up events and city stands across Nairobi. Find out where we'll be next.</p>
            <Link to="/events" className="btn-accent">View Event Calendar</Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
