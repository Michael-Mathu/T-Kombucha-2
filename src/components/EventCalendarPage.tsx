import { motion } from 'framer-motion';
import { MapPin, ChevronLeft, CalendarPlus, Mail } from 'lucide-react';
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
          <a href={`mailto:${BRAND.email}?subject=RSVP:%20${batch.title}%20Tasting`} className="btn-accent">
            <Mail size={16} />
            RSVP Now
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

  // Group batches by Month-Year
  const groupedEvents = BATCHES.reduce((acc, batch) => {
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
    <div className="event-page noise-overlay">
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
            <span className="section-badge">Community</span>
            <h1 className="mega-title">Event <span className="accent">Calendar</span></h1>
            <p className="page-subtitle readable-block">Secure your spot at our upcoming pop-ups, exclusive tastings, and city stands.</p>
          </motion.div>
        </header>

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
