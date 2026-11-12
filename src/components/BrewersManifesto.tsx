import { motion } from 'framer-motion';
import { Heart, Leaf, Zap, RefreshCw } from 'lucide-react';
import './BrewersManifesto.css';

export default function BrewersManifesto() {
  return (
    <section className="manifesto-section" id="philosophy">
      <div className="container">
        <div className="manifesto-grid">
          <motion.div 
            className="manifesto-story"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="section-badge">Origin story</span>
            <h2 className="section-title">A labour of love</h2>
            <p className="text-body readable-block">
              Té · Kombucha started in a small kitchen with a single glass jar and a curiosity for the "living brew." What began as a personal ritual to find balance in a busy city evolved into a partnership dedicated to the search for the perfect fizz and the purest botanicals.
            </p>
            <p className="text-body readable-block">
              Every bottle is a culmination of collective trial, error, and patience. We don't believe in shortcuts—just organic tea, raw sugar, and time.
            </p>
            <div className="manifesto-signature">
              <span>The Brew Alchemists</span>
              <small>Jerome, James & Jesse</small>
            </div>
          </motion.div>

          <motion.div 
            className="manifesto-points"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="m-point">
              <Leaf className="m-icon" />
              <div>
                <h3>Hyper-Local Sourcing</h3>
                <p>We source our honey from city hives, our <strong>green and purple tea</strong> from local farmers, and our herbs from local urban gardens whenever the season allows.</p>
              </div>
            </div>
            <div className="m-point">
              <RefreshCw className="m-icon" />
              <div>
                <h3>Zero-Waste Intent</h3>
                <p>Our bottles are designed to be reused. We operate a small-scale closed-loop system for our local community.</p>
              </div>
            </div>
            <div className="m-point">
              <Zap className="m-icon" />
              <div>
                <h3>Maximum Fizz, Naturally</h3>
                <p>No forced carbonation here. Every bubble is created by the culture itself during the secondary ferment.</p>
              </div>
            </div>
            <div className="m-point">
              <Heart className="m-icon" />
              <div>
                <h3>Traditional Methods</h3>
                <p>We stick to the old ways. Hand-harvested, hand-bottled, and always raw and unpasteurized.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
