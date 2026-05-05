import { motion } from 'framer-motion';
import { MessageSquare, MapPin, Send } from 'lucide-react';
import './CommunityFeedback.css';

export default function CommunityFeedback() {
  return (
    <section className="community-section" id="community">
      <div className="container">
        <div className="community-grid">
          <motion.div 
            className="feedback-form-wrap frosted"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="form-header">
              <MessageSquare size={24} className="form-icon" />
              <h3>Sampled the latest batch?</h3>
              <p>Your feedback drives the next experiment. Tell us what you thought about the fizz, flavor, and feel.</p>
            </div>
            
            <form className="feedback-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <input type="text" placeholder="Your Name" />
              </div>
              <div className="form-group">
                <select defaultValue="">
                  <option value="" disabled>Which flavor did you try?</option>
                  <option value="mango">Mango & Basil</option>
                  <option value="hibiscus">Hibiscus & Strawberry</option>
                  <option value="lemon">Lemon & Ginger</option>
                  <option value="other">Experimental / Other</option>
                </select>
              </div>
              <div className="form-group">
                <textarea placeholder="How was the experience? (fizz, sweetness, aroma...)"></textarea>
              </div>
              <button type="submit" className="submit-btn">
                <span>Send to the Brewery</span>
                <Send size={16} />
              </button>
            </form>
          </motion.div>

          <motion.div 
            className="sourcing-content"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="section-tag">Community</span>
            <h2 className="section-title">Rooted in Place</h2>
            <p className="text-body">
              We aren't a massive entity. We are a part of the city we brew in. That means sourcing our ingredients from the people and places we know.
            </p>
            
            <div className="sourcing-list">
              <div className="s-item">
                <MapPin size={18} className="s-icon" />
                <div>
                  <h4>City Hive Honey</h4>
                  <p>Our raw honey comes from a small network of rooftop hives in the downtown district.</p>
                </div>
              </div>
              <div className="s-item">
                <MapPin size={18} className="s-icon" />
                <div>
                  <h4>Urban Garden Herbs</h4>
                  <p>Our basil and mint are harvested weekly from the community garden on 4th Street.</p>
                </div>
              </div>
              <div className="s-item">
                <MapPin size={18} className="s-icon" />
                <div>
                  <h4>Single-Origin Tea</h4>
                  <p>We work directly with a local importer to source organic, shade-grown green and black teas.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
