import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './TeamSection.css';

const TEAM = [
  {
    name: 'Jerome Njihia',
    role: 'Founder',
    bio: 'Drives the health-forward mission, with a focus on urban wellness and sustainable growth in Nairobi.',
  },
  {
    name: 'James Gatihi',
    role: 'Co-Founder',
    bio: 'Bridges artisanal craft and community connection through careful, steady expansion.',
  },
  {
    name: 'Jesse Hook',
    role: 'Head of Brew',
    bio: 'The fermentation lead: sourcing local botanicals and perfecting every living batch.',
  },
];

interface TeamSectionProps {
  /** Home page: a short founders strip that links to the full story */
  compact?: boolean;
}

export default function TeamSection({ compact = false }: TeamSectionProps) {
  return (
    <section className={`team-section ${compact ? 'is-compact' : ''}`} id="team">
      <div className="container">
        <motion.div
          className="team-header"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        >
          <span className="team-label">The team</span>
          <h2 className="team-title">
            Meet the <em>brewers.</em>
          </h2>
          <p className="team-subtitle">
            A small partnership, brewing slowly in Nairobi.
          </p>
        </motion.div>

        {compact ? (
          <motion.div
            className="team-strip"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          >
            <ul className="team-strip-list">
              {TEAM.map((member) => (
                <li key={member.name} className="team-strip-item">
                  <span className="member-initial-sm" aria-hidden="true">
                    {member.name.split(' ').map((n) => n[0]).join('')}
                  </span>
                  <span>
                    <span className="strip-name">{member.name}</span>
                    <span className="strip-role">{member.role}</span>
                  </span>
                </li>
              ))}
            </ul>
            <Link to="/about" className="btn-outline">
              Read our story
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </motion.div>
        ) : (
          <div className="team-grid">
            {TEAM.map((member, i) => (
              <motion.div
                key={member.name}
                className="team-member"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
              >
                <div className="member-avatar" aria-hidden="true">
                  <span className="member-initial">
                    {member.name.split(' ').map((n) => n[0]).join('')}
                  </span>
                </div>

                <div className="member-info">
                  <h3 className="member-name">{member.name}</h3>
                  <span className="member-role">{member.role}</span>
                  <p className="member-bio">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
