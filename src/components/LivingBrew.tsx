import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Leaf, Sparkles, Clock, Zap, Droplet } from 'lucide-react';
import './LivingBrew.css';

/* A true five-step sequence, so the numbers carry meaning.
   Only the fermentation step has a real figure, so only that one is large. */
const STEPS = [
  {
    number: '01',
    title: 'Source',
    icon: Leaf,
    description:
      'Organic tea and botanicals from small farms, chosen one ingredient at a time.',
    detail: 'Green and black tea · Locally foraged herbs',
  },
  {
    number: '02',
    title: 'Culture',
    icon: Sparkles,
    description:
      'A healthy mother culture, fed every day, gives each batch its clean fermentation and live cultures.',
    detail: 'Bacteria and yeast · Fed daily',
  },
  {
    number: '03',
    title: 'Ferment',
    icon: Clock,
    stat: '14–21 days',
    description:
      'Time does the work. Patient fermentation turns sweet tea into something tangy and complex. We never rush it.',
    detail: 'Primary ferment · Temperature controlled',
  },
  {
    number: '04',
    title: 'Flavour',
    icon: Zap,
    description:
      'A second ferment with fruit, botanicals and spices gives each bottle its character, and its natural fizz.',
    detail: 'Real fruit · Natural carbonation',
  },
  {
    number: '05',
    title: 'Bottle',
    icon: Droplet,
    description:
      'Small batches, hand-labelled and delivered cold. From our brew room to your fridge, raw and alive.',
    detail: 'Batch numbered · Raw and unfiltered',
  },
];

export default function LivingBrew() {
  /* A line that fills as you scroll through the five steps */
  const gridRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: gridRef, offset: ['start 85%', 'end 55%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });

  return (
    <section className="living-brew" id="process">
      <div className="container">
        <motion.div
          className="brew-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        >
          <span className="brew-label">How it's brewed</span>
          <h2 className="brew-title">
            Five steps, <em className="squiggle">no shortcuts.</em>
          </h2>
          <p className="brew-intro">
            Every bottle is the result of tea, time and a living culture. Here is what happens between the farm and your fridge.
          </p>
        </motion.div>

        <div className="brew-progress" aria-hidden="true">
          <motion.div className="brew-progress-fill" style={{ scaleX: progress }} />
        </div>

        <ol className="brew-bento" ref={gridRef}>
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.li
                key={step.number}
                className="bento-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                whileHover={{ y: -8, rotate: i % 2 ? 1 : -1 }}
                transition={{ type: 'spring', stiffness: 240, damping: 20, delay: i * 0.05 }}
              >
                <div className="bento-inner">
                  <div className="bento-top">
                    <span className="bento-number">{step.number}</span>
                    <Icon size={20} className="bento-icon" aria-hidden="true" />
                  </div>

                  <h3 className="bento-title">{step.title}</h3>

                  {step.stat && <div className="bento-stat">{step.stat}</div>}

                  <p className="bento-desc">{step.description}</p>

                  <span className="bento-detail">{step.detail}</span>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
