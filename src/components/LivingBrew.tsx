import { motion } from 'framer-motion';
import { Leaf, Sparkles, Clock, Zap, Droplet } from 'lucide-react';
import './LivingBrew.css';

const STEPS = [
  {
    number: '01',
    title: 'Source',
    stat: 'Local',
    statColor: '#1a8b5c',
    icon: Leaf,
    description:
      'We hand-select organic teas and botanicals from small farms. Every ingredient has a name, a story, and a reason.',
    detail: 'Single-origin green & black tea · Locally foraged herbs',
  },
  {
    number: '02',
    title: 'Culture',
    stat: 'Pure',
    statColor: '#FF6B35',
    icon: Sparkles,
    description:
      'A freshly cultivated, high-strength SCOBY colony engineered for absolute precision and peak vitality, bringing clean fermentation and optimized probiotic power to every single batch.',
    detail: 'Symbiotic culture of bacteria & yeast · Fed daily',
  },
  {
    number: '03',
    title: 'Ferment',
    stat: '14-21',
    statColor: '#00D4FF',
    icon: Clock,
    description:
      'Time does the work. 14–21 days of patient fermentation transforms sweet tea into a complex, tangy, probiotic elixir. We never rush it.',
    detail: '14–21 day primary ferment · Temperature controlled',
  },
  {
    number: '04',
    title: 'Flavor',
    stat: 'Cold',
    statColor: '#FFD93D',
    icon: Zap,
    description:
      'A second ferment with cold-pressed fruits, botanicals, and spices gives each variant its character. This is where the magic happens — and the carbonation.',
    detail: 'Cold-pressed additions · Natural effervescence',
  },
  {
    number: '05',
    title: 'Bottle',
    stat: 'Raw',
    statColor: '#1a8b5c',
    icon: Droplet,
    description:
      'Small batches, hand-labeled, cold-shipped. From our brew room to your fridge — raw, unfiltered, and very much alive.',
    detail: 'Amber glass · UV protected · Batch numbered',
  },
];

export default function LivingBrew() {
  return (
    <section className="living-brew" id="process">
      <div className="container">
        {/* Gigi-style section header (dark) */}
        <motion.div
          className="brew-header"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        >
          <motion.span
            className="brew-label"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            THE LIVING BREW
          </motion.span>
          <motion.h2
            className="brew-title"
            initial={{ y: 60, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1], delay: 0.2 }}
          >
            Process & Ingredients
          </motion.h2>
          <motion.div
            className="brew-title-line"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          />
        </motion.div>

        {/* Bento Grid */}
        <div className="brew-bento">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                className="bento-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.7,
                  ease: [0.23, 1, 0.32, 1],
                  delay: i * 0.08,
                }}
              >
                {/* Hover glow border */}
                <div
                  className="bento-glow"
                  style={{
                    background: `linear-gradient(135deg, ${step.statColor}40, transparent, ${step.statColor}40)`,
                  }}
                />
                <div className="bento-inner">
                  {/* Icon */}
                  <div
                    className="bento-icon-wrap"
                    style={{ backgroundColor: `${step.statColor}20` }}
                  >
                    <Icon size={20} style={{ color: step.statColor }} />
                  </div>

                  {/* Stat */}
                  <div className="bento-stat" style={{ color: step.statColor }}>
                    {step.stat}
                  </div>

                  {/* Title */}
                  <h3 className="bento-title">{step.title}</h3>

                  {/* Description */}
                  <p className="bento-desc">{step.description}</p>

                  {/* Detail */}
                  <span className="bento-detail">{step.detail}</span>

                  {/* Bottom accent line */}
                  <motion.div
                    className="bento-line"
                    style={{ backgroundColor: step.statColor }}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.3 + i * 0.1 }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
