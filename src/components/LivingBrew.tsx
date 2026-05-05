import { motion } from 'framer-motion';
import './LivingBrew.css';

const STEPS = [
  {
    number: '01',
    title: 'Source',
    description:
      'We hand-select organic teas and botanicals from small farms. Every ingredient has a name, a story, and a reason.',
    detail: 'Single-origin green & black tea · Locally foraged herbs',
  },
  {
    number: '02',
    title: 'Culture',
    description:
      'Our SCOBY colony — the living heart of every brew — has been nurtured for over 5 years. It\'s alive, it\'s thriving, and it knows what it\'s doing.',
    detail: 'Symbiotic culture of bacteria & yeast · Fed daily',
  },
  {
    number: '03',
    title: 'Ferment',
    description:
      'Time does the work. 14–21 days of patient fermentation transforms sweet tea into a complex, tangy, probiotic elixir. We never rush it.',
    detail: '14–21 day primary ferment · Temperature controlled',
  },
  {
    number: '04',
    title: 'Flavor',
    description:
      'A second ferment with cold-pressed fruits, botanicals, and spices gives each variant its character. This is where the magic happens — and the carbonation.',
    detail: 'Cold-pressed additions · Natural effervescence',
  },
  {
    number: '05',
    title: 'Bottle',
    description:
      'Small batches, hand-labeled, cold-shipped. From our brew room to your fridge — raw, unfiltered, and very much alive.',
    detail: 'Amber glass · UV protected · Batch numbered',
  },
];

export default function LivingBrew() {
  return (
    <section className="living-brew" id="process">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        >
          <span className="section-tag">The Process</span>
          <h2 className="section-title">The Living Brew</h2>
          <p className="text-body section-subtitle">
            From leaf to bottle — a ritual of patience, science, and respect for the culture.
          </p>
        </motion.div>

        <div className="brew-timeline">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.number}
              className="brew-step"
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.7,
                ease: [0.23, 1, 0.32, 1],
                delay: i * 0.08,
              }}
            >
              <div className="step-number-col">
                <span className="step-number">{step.number}</span>
                {i < STEPS.length - 1 && <div className="step-line" />}
              </div>
              <div className="step-content">
                <h3 className="step-title">{step.title}</h3>
                <p className="step-desc">{step.description}</p>
                <span className="step-detail">{step.detail}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
