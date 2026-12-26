import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronLeft, 
  ArrowRight,
  CheckCircle,
  Loader2,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePageTitle } from '../utils/usePageTitle';
import { useApplicationStore } from '../store/useApplicationStore';
import WholesaleLoginModal from './WholesaleLoginModal';
import { whatsappLink } from '../utils/sendMail';
import './PartnershipPage.css';



export default function PartnershipPage() {
  usePageTitle('Stock the Ritual');
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const { data, updateField, submitApplication, isSubmitting, isSubmitted, error } = useApplicationStore();

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await submitApplication();
  };

  return (
    <div className="partnership-page page-band band-mango">
      <div className="container">
        <header className="page-header">
          <Link to="/" className="back-link">
            <ChevronLeft size={20} />
            Back to home
          </Link>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="hero-centered"
          >
            <span className="section-badge">Stockists</span>
            <h1 className="mega-title">Stock the <span className="accent squiggle">ritual.</span></h1>
            <p className="text-body readable-block">
              Bring live, small-batch kombucha to your café, studio or shop. We deliver direct, packed cold, and we keep it simple to reorder.
            </p>
            
            <div className="hero-actions">
              <a href="#apply" className="btn-accent">Apply to stock Té</a>
              <button className="btn-outline" onClick={() => setIsLoginOpen(true)}>
                Already a partner? Sign in
              </button>
            </div>
          </motion.div>
        </header>

        {/* What you get + how it works */}
        <section className="partner-value" aria-labelledby="partner-value-title">
          <h2 id="partner-value-title" className="partner-value-title">What stocking Té looks like</h2>
          <div className="partner-grid">
            <div className="partner-card">
              <h3>Direct delivery</h3>
              <p>We bring it to you, packed cold, so every bottle arrives the way we bottled it.</p>
            </div>
            <div className="partner-card">
              <h3>Easy reordering</h3>
              <p>A partner portal lets you build and repeat orders in a few taps, in cases or kegs.</p>
            </div>
            <div className="partner-card">
              <h3>Materials for your team</h3>
              <p>Menu inserts, product photos and brand guidelines, so Té looks right on your shelf.</p>
            </div>
          </div>

          <ol className="partner-steps">
            <li><span>Apply</span> Tell us about your space below. It takes a minute.</li>
            <li><span>Taste</span> We get in touch, share wholesale pricing and bring samples.</li>
            <li><span>Order</span> Sign in to the partner portal and place your first order.</li>
          </ol>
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
                  <h2>Application received</h2>
                  <p>We've received your details. Our team will review your space and be in touch within 24 hours.</p>
                  <Link to="/" className="btn-accent">Return Home</Link>
                </motion.div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  key="form"
                >
                  <div className="form-header">
                    <h2>Stockist application</h2>
                    <p>A few details and we'll be in touch. We can talk volumes and pricing once we speak.</p>
                  </div>

                  <form method="post" onSubmit={handleFormSubmit} className="stockist-form">
                    <div className="form-row">
                      <div className="input-group">
                        <label htmlFor="sf-name">Your name</label>
                        <input
                          id="sf-name"
                          type="text"
                          required
                          autoComplete="name"
                          value={data.name}
                          onChange={(e) => updateField('name', e.target.value)}
                        />
                      </div>
                      <div className="input-group">
                        <label htmlFor="sf-business">Business name</label>
                        <input
                          id="sf-business"
                          type="text"
                          required
                          autoComplete="organization"
                          value={data.businessName}
                          onChange={(e) => updateField('businessName', e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="input-group">
                        <label htmlFor="sf-type">Business type</label>
                        <select
                          id="sf-type"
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
                        <label htmlFor="sf-phone">Phone (WhatsApp if you can)</label>
                        <input
                          id="sf-phone"
                          type="tel"
                          required
                          autoComplete="tel"
                          value={data.phone}
                          onChange={(e) => updateField('phone', e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="input-group">
                        <label htmlFor="sf-email">Email</label>
                        <input
                          id="sf-email"
                          type="email"
                          required
                          autoComplete="email"
                          value={data.email}
                          onChange={(e) => updateField('email', e.target.value)}
                        />
                      </div>
                      <div className="input-group">
                        <label htmlFor="sf-hood">Neighbourhood (optional)</label>
                        <input
                          id="sf-hood"
                          type="text"
                          placeholder="e.g. Westlands, Kilimani"
                          value={data.neighborhood}
                          onChange={(e) => updateField('neighborhood', e.target.value)}
                        />
                      </div>
                    </div>

                    {error && (
                      <p className="form-send-error" role="alert">
                        That did not send. Try again, or{' '}
                        <a href={whatsappLink(`Stockist application: ${data.businessName}, ${data.name}, ${data.phone}`)} target="_blank" rel="noopener noreferrer">send it on WhatsApp</a>.
                      </p>
                    )}
                    <p className="form-privacy">Your details are emailed to us through Web3Forms and only used to reply to you.</p>

                    <button type="submit" className="btn-accent form-submit" disabled={isSubmitting}>
                      {isSubmitting ? <Loader2 className="spin" size={20} /> : (
                        <>
                          Submit application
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
