import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, ChevronLeft, CalendarPlus, MessageCircle } from 'lucide-react';
import { BATCHES, type Batch } from '../data/batches';
import { Link } from 'react-router-dom';
import { usePageTitle } from '../utils/usePageTitle';
import { BRAND } from '../data/brand';
import './EventCalendarPage.css';

// Helper to generate Google Calendar Link
const generateGCalLink = (batch: Batch) => {
  if (!batch.meetup.isoDate) return '#';
  
  const date = new Date(batch.meetup.isoDate);
  // Default event duration: 2 hours
  const endDate = new Date(date.getTime() + 2 * 60 * 60 * 1000);
  
  const formatTime = (d: Date) => d.toISOString().replace(/-|:|\.\d\d\d/g, '');
  
  const title = encodeURIComponent(`${batch.title} Tasting - Té · Kombucha`);
  const details = encodeURIComponent(`Join us for the exclusive tasting of Batch #${batch.batchNumber}: ${batch.title}.`);
  const location = encodeURIComponent(batch.meetup.location);
  const dates = `${formatTime(date)}/${formatTime(endDate)}`;

  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${location}&dates=${dates}`;
};

const generateMapLink = (location: string) => {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`;
};

function TicketCard({ batch, index }: { batch: Batch; index: number }) {
  const dateObj = batch.meetup.isoDate ? new Date(batch.meetup.isoDate) : null;
  
  const month = dateObj ? dateObj.toLocaleString('default', { month: 'short' }) : 'TBA';
  const day = dateObj ? dateObj.getDate() : '--';
  const time = dateObj ? dateObj.toLocaleTimeString('default', { hour: 'numeric', minute: '2-digit' }) : '';

  return (
    <motion.div 
      className="ticket-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      <div className="ticket-date">
        <span className="t-month">{month}</span>
        <span className="t-day">{day}</span>
        <span className="t-time">{time}</span>
      </div>

      <div className="ticket-body">
        <div>
          <div className="ticket-header">
            <span className="t-batch">Batch #{batch.batchNumber} Launch</span>
          </div>
          <h3 className="ticket-title">{batch.title} Tasting</h3>
          
          <div style={{ marginTop: '12px' }}>
            <a 
              href={generateMapLink(batch.meetup.location)} 
              target="_blank" 
              rel="noopener noreferrer"
              className="ticket-location"
            >
              <MapPin size={14} />
              {batch.meetup.location}
            </a>
          </div>
        </div>

        <div className="ticket-actions">
          <a
            href={`https://wa.me/${BRAND.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(`Hi Té, I'd like to RSVP for the ${batch.title} Tasting.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-accent"
          >
            <MessageCircle size={16} />
            RSVP on WhatsApp
          </a>
          {batch.meetup.isoDate && (
            <a 
              href={generateGCalLink(batch)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <CalendarPlus size={16} />
              Add to Calendar
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function EventCalendarPage() {
  usePageTitle('Event Calendar');

  // Only upcoming events: past dates are hidden automatically
  const [now] = useState(() => Date.now());
  const upcoming = BATCHES.filter(
    (b) => b.meetup.isoDate && new Date(b.meetup.isoDate).getTime() >= now
  );

  // Group batches by Month-Year
  const groupedEvents = upcoming.reduce((acc, batch) => {
    if (!batch.meetup.isoDate) return acc;
    const date = new Date(batch.meetup.isoDate);
    const monthYear = date.toLocaleString('default', { month: 'long', year: 'numeric' });
    
    if (!acc[monthYear]) acc[monthYear] = [];
    acc[monthYear].push(batch);
    return acc;
  }, {} as Record<string, Batch[]>);

  // Sort months (simple string sort might not work for all years, but works for mock data)
  // For production, sort by actual Date timestamps
  const sortedMonths = Object.keys(groupedEvents).sort((a, b) => {
    return new Date(a).getTime() - new Date(b).getTime();
  });

  return (
    <div className="event-page page-band band-lemon">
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
            <span className="section-badge">Community</span>
            <h1 className="mega-title">Find us <span className="accent squiggle">in the city</span></h1>
            <p className="page-subtitle readable-block">Pop-ups, tastings and city stands. RSVP on WhatsApp and we'll save you a bottle.</p>
          </motion.div>
        </header>

        {sortedMonths.length === 0 && (
          <div className="event-empty">
            <h2>No stands on the calendar right now</h2>
            <p>We announce pop-ups and tastings a few days ahead. Message us and we'll tell you where we'll be next.</p>
            <a
              href={`https://wa.me/${BRAND.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent("Hi Té, where will you be next?")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-accent"
            >
              <MessageCircle size={16} />
              Ask on WhatsApp
            </a>
          </div>
        )}

        <div className="event-timeline">
          {sortedMonths.map((monthYear) => (
            <div key={monthYear} className="month-group">
              <motion.h2 
                className="month-header"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                {monthYear}
              </motion.h2>
              
              {groupedEvents[monthYear].map((batch, i) => (
                <TicketCard key={batch.id} batch={batch} index={i} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
