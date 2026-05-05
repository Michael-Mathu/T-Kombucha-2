import { motion } from 'framer-motion';
import { MessageCircle, Mail, Camera, Music, ChevronLeft, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BRAND } from '../data/brand';
import { usePageTitle } from '../utils/usePageTitle';
import './PartnershipPage.css';

export default function PartnershipPage() {
  usePageTitle('Partnership');

  return (
    <div className="partnership-page">
      <div className="container">
        <header className="page-header">
          <Link to="/" className="back-link">
            <ChevronLeft size={20} />
            Back to Brews
          </Link>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="header-content"
          >
            <span className="section-tag">Network</span>
            <h1 className="page-title">Future Supplier / Distributor</h1>
            <p className="page-subtitle">Collaborate with the brew alchemists. For stockists, events, and community projects.</p>
          </motion.div>
        </header>

        <div className="portal-grid">
          {/* Main Contact Card */}
          <motion.div 
            className="portal-card main-contact"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="card-header">
              <MessageCircle className="icon-large" />
              <h2>Direct Connection</h2>
            </div>
            <p>Our WhatsApp concierge is open for wholesale inquiries, bulk orders, and real-time support.</p>
            <a href={BRAND.whatsapp} target="_blank" rel="noopener noreferrer" className="wa-button">
              Chat on WhatsApp
              <ArrowRight size={20} />
            </a>
          </motion.div>

          {/* Secondary Links */}
          <div className="portal-links">
            <motion.a 
              href={`mailto:${BRAND.email}`}
              className="link-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Mail />
              <div>
                <h3>Email Us</h3>
                <span>{BRAND.email}</span>
              </div>
            </motion.a>

            <motion.a 
              href={BRAND.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="link-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Camera />
              <div>
                <h3>Instagram</h3>
                <span>{BRAND.instagramHandle}</span>
              </div>
            </motion.a>

            <motion.a 
              href={BRAND.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="link-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Music />
              <div>
                <h3>TikTok</h3>
                <span>{BRAND.tiktokHandle}</span>
              </div>
            </motion.a>
          </div>
        </div>
      </div>
    </div>
  );
}
