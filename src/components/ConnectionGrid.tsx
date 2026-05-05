import { motion } from 'framer-motion';
import { MessageCircle, Mail, Camera, Music, ArrowRight } from 'lucide-react';
import { BRAND } from '../data/brand';
import './ConnectionGrid.css';

export default function ConnectionGrid() {
  const LINKS = [
    {
      title: 'Instagram',
      handle: BRAND.instagramHandle,
      url: BRAND.instagram,
      icon: <Camera />,
      delay: 0.1
    },
    {
      title: 'TikTok',
      handle: BRAND.tiktokHandle,
      url: BRAND.tiktok,
      icon: <Music />,
      delay: 0.2
    },
    {
      title: 'Email',
      handle: BRAND.email,
      url: `mailto:${BRAND.email}`,
      icon: <Mail />,
      delay: 0.3
    }
  ];

  return (
    <section className="connection-section">
      <div className="container">
        <div className="connection-grid">
          {/* Main WhatsApp Card */}
          <motion.div 
            className="connection-card main-card frosted"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="card-inner">
              <div className="icon-wrap">
                <MessageCircle size={32} />
              </div>
              <div className="card-content">
                <span className="card-tag">Direct Connection</span>
                <h3>WhatsApp Concierge</h3>
                <p>Real-time support for wholesale, orders, and brewing inquiries.</p>
                <a href={BRAND.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-wa">
                  Open WhatsApp
                  <ArrowRight size={18} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Social/Email Grid */}
          <div className="social-subgrid">
            {LINKS.map((link, i) => (
              <motion.a
                key={i}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="social-card frosted"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: link.delay }}
              >
                <div className="s-icon">
                  {link.icon}
                </div>
                <div className="s-info">
                  <h4>{link.title}</h4>
                  <span>{link.handle}</span>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
