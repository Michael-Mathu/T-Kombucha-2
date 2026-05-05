import { motion } from 'framer-motion';
import './Journal.css';

const ARTICLES = [
  {
    tag: 'Rituals',
    title: 'The Afternoon Reset',
    excerpt: 'How a 10-minute pause and a cold-pressed ferment can transform your creative flow.',
    image: 'https://images.unsplash.com/photo-1545231027-63b6f2a759d8?q=80&w=800&auto=format&fit=crop', // Minimal urban desk
    date: 'May 04, 2024'
  },
  {
    tag: 'Culture',
    title: 'Urban Fermentation',
    excerpt: 'Exploring the intersection of ancient craft and modern city life with artist Leo Chen.',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=800&auto=format&fit=crop', // Urban art space
    date: 'Apr 28, 2024'
  },
  {
    tag: 'Pairings',
    title: 'Botanical Balance',
    excerpt: 'Why Hibiscus & Strawberry is the perfect companion for your morning golden hour.',
    image: 'https://images.unsplash.com/photo-1556881286-fc6915169721?q=80&w=800&auto=format&fit=crop', // Aesthetic breakfast
    date: 'Apr 22, 2024'
  }
];

export default function Journal() {
  return (
    <section className="journal-section" id="journal">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        >
          <span className="section-tag">Editorial</span>
          <h2 className="section-title">The Journal</h2>
          <p className="text-body section-subtitle">
            Stories of culture, craft, and the rituals that keep the city breathing.
          </p>
        </motion.div>

        <div className="journal-grid">
          {ARTICLES.map((article, i) => (
            <motion.article
              key={article.title}
              className="journal-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <div className="journal-img-wrap">
                <img src={article.image} alt={article.title} loading="lazy" />
                <span className="journal-card-tag">{article.tag}</span>
              </div>
              <div className="journal-card-content">
                <span className="journal-date">{article.date}</span>
                <h3 className="journal-card-title">{article.title}</h3>
                <p className="journal-excerpt">{article.excerpt}</p>
                <a href="#" className="read-more">Read Story</a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
