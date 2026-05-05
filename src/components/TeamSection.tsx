import { motion } from 'framer-motion';
import './TeamSection.css';

const TEAM = [
  {
    name: 'Jerome Njihia',
    role: 'Founder & Vision',
    bio: 'Driving the health-forward mission with a focus on urban wellness and sustainable growth in Nairobi.'
  },
  {
    name: 'James Gatihi',
    role: 'Co-founder & Strategy',
    bio: 'Bridging the gap between artisanal craft and community connection through strategic expansion.'
  },
  {
    name: 'Jesse Hook',
    role: 'Head of Brew & Craft Lead',
    bio: 'The master of fermentation, dedicated to sourcing local botanicals and perfecting every living batch.'
  },
  {
    name: 'Michael Mathu',
    role: 'Technical Lead',
    bio: 'Architect of the brand\'s digital presence, ensuring high-performance and seamless community connections.'
  },
  {
    name: 'Trevor Irungu',
    role: 'Marketing Lead',
    bio: 'The creative voice of the brand, crafting the narratives that bring the Te ritual to life across the city.'
  }
];

export default function TeamSection() {
  return (
    <section className="team-section" id="team">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-tag">Leadership</span>
          <h2 className="section-title">The Partnership</h2>
          <p className="section-subtitle">A collective dedicated to the art of the living brew.</p>
        </motion.div>

        <div className="team-grid">
          {TEAM.map((member, i) => (
            <motion.div 
              key={member.name}
              className="team-member"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              <div className="member-info">
                <h3>{member.name}</h3>
                <span className="member-role">{member.role}</span>
                <p className="member-bio">{member.bio}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
