import { motion } from 'framer-motion';
import BrewersManifesto from './BrewersManifesto';
import TeamSection from './TeamSection';
import { ChevronLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePageTitle } from '../utils/usePageTitle';
import './AboutPage.css';

export default function AboutPage() {
  usePageTitle('Our Story');
  return (
    <div className="about-page page-band band-hibiscus">
      <div className="container">
        <header className="page-header">
          <Link to="/" className="back-link">
            <ChevronLeft size={20} />
            Back to home
          </Link>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="header-content"
          >
            <span className="section-badge">Our story</span>
            <h1 className="mega-title">The brew <span className="accent squiggle">alchemists</span></h1>
            <p className="page-subtitle">Behind every bottle is a ritual of patience, curiosity, and a dedication to the living brew.</p>
          </motion.div>
        </header>

        <div className="about-content">
          <section className="about-manifesto">
            <BrewersManifesto />
          </section>
          
          <section className="about-team">
            <TeamSection />
          </section>
        </div>
      </div>
    </div>
  );
}
