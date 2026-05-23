import { motion } from 'framer-motion';
import { MapPin, ArrowRight, Share2, Users, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Network.css';

export default function Network() {
  const SOURCING = [
    {
      title: 'City Hive Honey',
      desc: 'Our raw honey comes from a small network of rooftop hives in the downtown district.',
      icon: <Share2 size={20} />
    },
    {
      title: 'Urban Garden Herbs',
      desc: 'Our basil and mint are harvested weekly from community gardens across the city.',
      icon: <Users size={20} />
    },
    {
      title: 'Single-Origin Tea',
      desc: 'We work directly with local importers to source organic, shade-grown green and black teas.',
      icon: <Heart size={20} />
    }
  ];

  return (
    <section className="network-section" id="network">
      <div className="container">
        <div className="network-grid">
          <motion.div 
            className="network-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="section-badge">Network</span>
            <h2 className="section-title">Rooted in Place</h2>
            <p className="text-body">
              We aren't a massive entity. We are a collective part of the city we brew in. That means sourcing our ingredients from the people and places we know, and growing together.
            </p>
            
            <div className="sourcing-grid">
              {SOURCING.map((item, i) => (
                <div key={i} className="sourcing-item">
                  <div className="s-icon-wrap">
                    {item.icon}
                  </div>
                  <div className="s-text">
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            className="network-cta-card frosted"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="cta-content">
              <MapPin className="cta-icon" size={32} />
              <h3>Join the Network</h3>
              <p>
                Collaborate with the brew alchemists. Whether you're a stockist, an event organizer, or a community project — let's build something real.
              </p>
              <div className="cta-actions">
                <Link to="/partnership" className="btn-accent">
                  Partner Portal
                  <ArrowRight size={18} />
                </Link>
                <a href="mailto:thebrewalchemists@gmail.com" className="btn-outline">
                  Direct Inquiry
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
