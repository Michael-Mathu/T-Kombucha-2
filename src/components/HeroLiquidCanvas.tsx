import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './HeroLiquidCanvas.css';
import { PRODUCTS } from '../data/products';
import { SpinSticker, WaveEdge } from './Alive';

/* Each flavour paints the whole hero. `fg` is the text colour that reads on it. */
const STAGE: Record<string, { bg: string; fg: string; soft: string; word: string }> = {
  'hibiscus-strawberry': { bg: '#C62F4A', fg: '#FFF6E5', soft: '#E0566B', word: 'bright.' },
  'mango-basil': { bg: '#F5A623', fg: '#2A160C', soft: '#FFC55A', word: 'real.' },
  'lemon-ginger': { bg: '#A9C23F', fg: '#2A160C', soft: '#C6DD5C', word: 'sharp.' },
};

const INK = '#2A160C';
const spring = { type: 'spring', stiffness: 260, damping: 24 } as const;

export default function HeroLiquidCanvas() {
  const [index, setIndex] = useState(1); // Mango & Basil first
  const [auto, setAuto] = useState(true);
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  /* Rotate flavours until the visitor picks one themselves */
  useEffect(() => {
    if (!auto || reduceMotion) return;
    const t = setInterval(() => setIndex((p) => (p + 1) % PRODUCTS.length), 5000);
    return () => clearInterval(t);
  }, [auto, reduceMotion]);

  const product = PRODUCTS[index];
  const stage = STAGE[product.id] ?? STAGE['mango-basil'];

  /* Parallax: the decorative shapes drift as the hero scrolls away */
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const driftSlow = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const driftFast = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const archLift = useTransform(scrollYProgress, [0, 1], [0, -40]);

  /* Rising bubbles: fixed positions so they do not jump between renders */
  const bubbles = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        left: `${(i * 61 + 7) % 100}%`,
        size: 8 + ((i * 37) % 22),
        delay: `${((i * 0.83) % 7).toFixed(2)}s`,
        duration: `${7 + ((i * 1.7) % 6)}s`,
      })),
    []
  );

  const pick = (i: number) => {
    setAuto(false);
    setIndex(i);
  };

  return (
    <motion.section
      ref={ref}
      className="hero"
      animate={{ backgroundColor: stage.bg, color: stage.fg }}
      transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
      style={{ '--hero-fg': stage.fg, '--hero-soft': stage.soft } as React.CSSProperties}
    >
      {/* Decorative shapes */}
      <motion.div className="hero-shape hero-shape-a" style={{ y: driftSlow, background: stage.soft }} aria-hidden="true" />
      <motion.div className="hero-shape hero-shape-b" style={{ y: driftFast, background: stage.soft }} aria-hidden="true" />

      <div className="hero-bubbles" aria-hidden="true">
        {bubbles.map((b, i) => (
          <span
            key={i}
            style={{ left: b.left, width: b.size, height: b.size, animationDelay: b.delay, animationDuration: b.duration }}
          />
        ))}
      </div>

      <div className="hero-content">
        <div className="hero-grid">
          {/* Copy */}
          <motion.div
            className="hero-copy"
            initial="hidden"
            animate="visible"
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } } }}
          >
            <motion.span
              className="hero-kicker"
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: spring } }}
            >
              Raw kombucha · brewed in Nairobi
            </motion.span>

            <motion.h1
              className="hero-headline"
              variants={{ hidden: { opacity: 0, y: 36 }, visible: { opacity: 1, y: 0, transition: spring } }}
            >
              Live balanced.
              <br />
              Sip{' '}
              <span className="hero-word-slot">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.em
                    key={stage.word}
                    className="hero-word squiggle"
                    initial={{ opacity: 0, y: 28, rotate: 4 }}
                    animate={{ opacity: 1, y: 0, rotate: 0 }}
                    exit={{ opacity: 0, y: -24, rotate: -4 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                  >
                    {stage.word}
                  </motion.em>
                </AnimatePresence>
              </span>
            </motion.h1>

            <motion.p
              className="hero-subhead"
              variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: spring } }}
            >
              Small-batch kombucha brewed slowly in Nairobi. Live cultures,
              real fruit, nothing forced.
            </motion.p>

            <motion.div
              className="hero-cta-row"
              variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: spring } }}
            >
              <a href="#shop" className="btn-accent hero-btn-primary">
                Shop flavours
                <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a href="#process" className="btn-outline hero-btn-secondary">
                How it's brewed
              </a>
            </motion.div>

            {/* Flavour picker */}
            <motion.div
              className="hero-picker"
              role="group"
              aria-label="Choose a flavour"
              variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: spring } }}
            >
              {PRODUCTS.map((p, i) => (
                <button
                  key={p.id}
                  className={`hero-pick ${i === index ? 'is-active' : ''}`}
                  onClick={() => pick(i)}
                  aria-pressed={i === index}
                >
                  <i style={{ background: STAGE[p.id]?.bg ?? p.color }} />
                  {p.name}
                </button>
              ))}
            </motion.div>
          </motion.div>

          {/* Product arch */}
          <motion.div className="hero-product" style={{ y: reduceMotion ? 0 : archLift }}>
            <div className="hero-arch">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.img
                  key={product.id}
                  src={product.cutout ?? product.image}
                  alt={`Té · Kombucha ${product.name}`}
                  className={`hero-arch-img ${product.cutout ? 'is-cutout' : ''}`}
                  width={800}
                  height={800}
                  initial={{ opacity: 0, y: 60, scale: 1.08 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -40, scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 180, damping: 22 }}
                />
              </AnimatePresence>
            </div>

            <motion.div
              className="hero-sticker"
              initial={{ scale: 0, rotate: -40 }}
              animate={{ scale: 1, rotate: -8 }}
              transition={{ type: 'spring', stiffness: 220, damping: 14, delay: 0.5 }}
            >
              <SpinSticker text="Raw · Live · Brewed in Nairobi · " />
            </motion.div>

            <Link to={`/flavor/${product.id}`} className="hero-now-pouring">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={product.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                >
                  Now pouring <strong>{product.name}</strong>
                </motion.span>
              </AnimatePresence>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </motion.div>
        </div>
      </div>

      <div className="hero-wave">
        <WaveEdge from="transparent" to={INK} />
      </div>
    </motion.section>
  );
}
