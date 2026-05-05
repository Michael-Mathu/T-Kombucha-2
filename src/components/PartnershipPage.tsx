import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronLeft, 
  Store, 
  TrendingUp, 
  Leaf, 
  Clock, 
  HeartHandshake, 
  ArrowRight,
  CheckCircle,
  Loader2,
  Package
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePageTitle } from '../utils/usePageTitle';
import { useApplicationStore } from '../store/useApplicationStore';
import WholesaleLoginModal from './WholesaleLoginModal';
import './PartnershipPage.css';

const BENEFITS = [
  {
    icon: <Package className="icon-glow" />,
    title: 'Premium Product',
    desc: 'Raw, unfiltered, and alive. A brew that stands out.'
  },
  {
    icon: <Clock className="icon-glow" />,
    title: 'Consistent Supply',
    desc: 'Fermentation schedules aligned perfectly to your demand.'
  },
  {
    icon: <TrendingUp className="icon-glow" />,
    title: 'Healthy Margins',
    desc: 'Competitive bulk pricing designed for sustainable growth.'
  },
  {
    icon: <Store className="icon-glow" />,
    title: 'Co-Branding Support',
    desc: 'Custom menus, table talkers, and branded glassware.'
  },
  {
    icon: <Leaf className="icon-glow" />,
    title: 'Zero-Waste Ethos',
    desc: 'Returnable bottles and locally sourced organic ingredients.'
  },
  {
    icon: <HeartHandshake className="icon-glow" />,
    title: 'Dedicated Support',
    desc: 'Rapid response via our partner-exclusive WhatsApp line.'
  }
];

export default function PartnershipPage() {
  usePageTitle('Stock the Ritual');
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const { data, updateField, submitApplication, isSubmitting, isSubmitted } = useApplicationStore();

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await submitApplication();
  };

  return (
    <div className="partnership-page">
      <div className="container">
        <header className="page-header">
          <Link to="/" className="back-link">
            <ChevronLeft size={20} />
            Back to Brews
          </Link>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="hero-centered"
          >
            <span className="section-tag">Partnership</span>
            <h1 className="headline-xl">Stock the Ritual</h1>
            <p className="text-body readable-block">
              Bring living culture to your café, studio, or shop. Small-batch, direct-delivery, and a commitment to urban wellness.
            </p>
            
            <div className="hero-actions">
              <a href="#apply" className="btn-primary">Apply Now</a>
              <button className="btn-ghost" onClick={() => setIsLoginOpen(true)}>
                Already a partner? Sign In
              </button>
            </div>
          </motion.div>
        </header>

        {/* Benefits Grid */}
        <section className="benefits-section">
          <div className="grid-breathe benefits-grid">
            {BENEFITS.map((benefit, i) => (
              <motion.div 
                key={benefit.title}
                className="benefit-card frosted"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                {benefit.icon}
                <h3>{benefit.title}</h3>
                <p>{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Application Form */}
        <section className="application-section" id="apply">
          <div className="form-container frosted">
            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div 
                  className="success-state"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  key="success"
                >
                  <CheckCircle size={64} className="icon-success" />
                  <h2>Your application is brewing</h2>
                  <p>We've received your details. Our team will review your space and be in touch within 24 hours.</p>
                  <Link to="/" className="btn-primary">Return Home</Link>
                </motion.div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  key="form"
                >
                  <div className="form-header">
                    <h2>Stockist Application</h2>
                    <p>Tell us about your business and we'll help you find the right fit.</p>
                  </div>

                  <form onSubmit={handleFormSubmit} className="stockist-form">
                    <div className="form-row">
                      <div className="input-group">
                        <label>Your Name</label>
                        <input 
                          type="text" 
                          required 
                          value={data.name}
                          onChange={(e) => updateField('name', e.target.value)}
                        />
                      </div>
                      <div className="input-group">
                        <label>Business Name</label>
                        <input 
                          type="text" 
                          required 
                          value={data.businessName}
                          onChange={(e) => updateField('businessName', e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="input-group">
                        <label>Business Type</label>
                        <select 
                          value={data.businessType}
                          onChange={(e) => updateField('businessType', e.target.value)}
                        >
                          <option>Cafe</option>
                          <option>Yoga Studio</option>
                          <option>Retail Shop</option>
                          <option>Restaurant</option>
                          <option>Other</option>
                        </select>
                      </div>
                      <div className="input-group">
                        <label>Est. Monthly Volume</label>
                        <select
                          value={data.monthlyVolume}
                          onChange={(e) => updateField('monthlyVolume', e.target.value)}
                        >
                          <option>1-5 cases</option>
                          <option>5-15 cases</option>
                          <option>15+ cases</option>
                          <option>Kegs only</option>
                        </select>
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="input-group">
                        <label>Email Address</label>
                        <input 
                          type="email" 
                          required 
                          value={data.email}
                          onChange={(e) => updateField('email', e.target.value)}
                        />
                      </div>
                      <div className="input-group">
                        <label>Phone Number</label>
                        <input 
                          type="tel" 
                          required 
                          value={data.phone}
                          onChange={(e) => updateField('phone', e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="input-group">
                      <label>Delivery Neighborhood</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Westlands, Kilimani..."
                        value={data.neighborhood}
                        onChange={(e) => updateField('neighborhood', e.target.value)}
                      />
                    </div>

                    <div className="input-group">
                      <label>Tell us about your space</label>
                      <textarea 
                        rows={4}
                        value={data.aboutSpace}
                        onChange={(e) => updateField('aboutSpace', e.target.value)}
                      />
                    </div>

                    <button type="submit" className="btn-primary form-submit" disabled={isSubmitting}>
                      {isSubmitting ? <Loader2 className="spin" size={20} /> : (
                        <>
                          Submit Application
                          <ArrowRight size={20} />
                        </>
                      )}
                    </button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>
      </div>

      <WholesaleLoginModal 
        isOpen={isLoginOpen} 
        onClose={() => setIsLoginOpen(false)} 
      />
    </div>
  );
}
