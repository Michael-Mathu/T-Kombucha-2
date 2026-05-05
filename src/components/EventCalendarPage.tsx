import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { MapPin, Clock, ExternalLink, ChevronLeft } from 'lucide-react';
import { BATCHES, type Batch } from '../data/batches';
import { Link } from 'react-router-dom';
import './EventCalendarPage.css';

function EventCard({ batch, index }: { batch: Batch; index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <motion.div 
      className="te-event-card-v2"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      onMouseEnter={() => !isMobile && setIsHovered(true)}
      onMouseLeave={() => !isMobile && setIsHovered(false)}
    >
      <div className="te-media-wrapper">
        {!isMobile && isHovered ? (
          <video 
            src={batch.videoUrl} 
            autoPlay 
            muted 
            loop 
            playsInline 
            className="te-event-video fade-in"
          />
        ) : (
          <img 
            src={batch.thumbnail} 
            alt={batch.title} 
            className="te-event-thumbnail" 
            loading="lazy" 
          />
        )}
      </div>

      <div className="te-event-info">
        <div className="te-event-header">
          <span className="te-batch-label">Batch #{batch.batchNumber} Launch</span>
          <h3 className="te-event-title">{batch.title} Tasting</h3>
        </div>
        <div className="te-event-details">
          <div className="te-detail-item">
            <MapPin size={16} />
            <span>{batch.meetup.location}</span>
          </div>
          <div className="te-detail-item">
            <Clock size={16} />
            <span>{batch.meetup.date}</span>
          </div>
        </div>
        <div className="te-event-action">
          <button className="te-join-button">
            Join Tasting
            <ExternalLink size={14} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function EventCalendarPage() {
  return (
    <div className="event-page">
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
            <span className="section-tag">Community</span>
            <h1 className="page-title">Event Calendar</h1>
            <p className="page-subtitle">A list of our upcoming pop-ups, tastings, and city stands.</p>
          </motion.div>
        </header>

        <div className="event-grid-v2">
          {BATCHES.map((batch, i) => (
            <EventCard key={batch.id} batch={batch} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
