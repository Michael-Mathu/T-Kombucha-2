import { motion } from 'framer-motion';
import './TeamSection.css';

const TEAM = [
  {
    name: 'Jerome Njihia',
    role: 'Founder',
    bio: 'Driving the health-forward mission with a focus on urban wellness and sustainable growth in Nairobi.',
  },
  {
    name: 'James Gatihi',
    role: 'Co-Founder',
    bio: 'Bridging the gap between artisanal craft and community connection through strategic expansion.',
  },
  {
    name: 'Jesse Hook',
    role: 'Head of Brew',
    bio: 'The master of fermentation, dedicated to sourcing local botanicals and perfecting every living batch.',
  },
];

export default function TeamSection() {
  return (
    <section className="team-section" id="team">
      <div className="container">
        {/* Gigi-style dark section header */}
        <motion.div
          className="team-header"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        >
          <span className="team-label">THE TEAM</span>
          <h2 className="team-title">
            THE{' '}
            <span className="team-title-accent">PARTNERSHIP</span>
          </h2>
          <p className="team-subtitle">
            A collective dedicated to the art of the living brew.
          </p>
        </motion.div>

        <div className="team-grid">
          {TEAM.map((member, i) => (
            <motion.div
              key={member.name}
              className="team-member"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            >
              {/* Member initial avatar */}
              <div className="member-avatar" aria-label={`Avatar for ${member.name}`}>
                <span className="member-initial" aria-hidden="true">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>

              <div className="member-info">
                <h3 className="member-name">{member.name}</h3>
                <span className="member-role">{member.role}</span>
                <p className="member-bio">{member.bio}</p>
              </div>

              {/* Divider line */}
              <motion.div
                className="member-line"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
