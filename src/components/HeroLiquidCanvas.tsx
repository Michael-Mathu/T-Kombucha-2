import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import './HeroLiquidCanvas.css';

export default function HeroLiquidCanvas() {
  const blobRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    // Subtle mouse-parallax on desktop
    const onMove = (e: MouseEvent) => {
      if (!blobRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 30;
      blobRef.current.style.transform = `translate(${x}px, ${y}px)`;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const stagger = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.12, delayChildren: 0.2 },
    },
  };

  const ease = [0.23, 1, 0.32, 1] as const;

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease },
    },
  };

  const productReveal = {
    hidden: { opacity: 0, scale: 0.8, rotate: -10 },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: { duration: 1.1, ease, delay: 0.4 },
    },
  };

  return (
    <section className="hero noise-overlay">
      {/* Ambient gradient background */}
      <div className="hero-ambient" />

      {/* SVG living blob (subtle background accent) */}
      <svg className="hero-svg" viewBox="0 0 800 800" aria-hidden="true">
        <defs>
          <filter id="ferment" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.012"
              numOctaves="4"
              result="noise"
              seed="2"
            >
              <animate
                attributeName="seed"
                from="0"
                to="100"
                dur="30s"
                repeatCount="indefinite"
              />
            </feTurbulence>
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="35"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
          <radialGradient id="brew-gradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.15" />
            <stop offset="50%" stopColor="var(--brew-copper)" stopOpacity="0.08" />
            <stop offset="100%" stopColor="var(--base)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle
          ref={blobRef}
          cx="400"
          cy="400"
          r="280"
          fill="url(#brew-gradient)"
          filter="url(#ferment)"
          className="hero-blob"
        />
      </svg>

      {/* Hero Content — Gigi-style 2-column */}
      <div className="hero-content">
        <motion.div
          className="hero-grid"
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          {/* Left Column — Copy */}
          <div className="hero-copy">
            <motion.div className="section-badge" variants={fadeUp}>
              CRAFT BREWED KOMBUCHA
            </motion.div>

            <div className="hero-headline-wrap">
              <motion.h1 className="mega-title hero-headline" variants={fadeUp}>
                Live Balanced,
              </motion.h1>
              <motion.h1 className="mega-title hero-headline" variants={fadeUp}>
                <span className="accent">Sip Real.</span>
              </motion.h1>
            </div>

            <motion.p className="hero-subhead" variants={fadeUp}>
              Craft brewed for the city that breathes. Raw culture. No shortcuts.
              <br />
              Welcome to your ritual.
            </motion.p>

            <motion.div className="hero-cta-row" variants={fadeUp}>
              <a href="#shop" className="btn-accent">
                Explore Flavors
                <svg className="cta-arrow" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a href="#process" className="btn-outline">
                The Living Brew
              </a>
            </motion.div>

            <motion.div className="feature-pills" variants={fadeUp}>
              <span className="feature-pill">Live Probiotics</span>
              <span className="feature-pill">Raw & Unfiltered</span>
              <span className="feature-pill">Small Batch</span>
              <span className="feature-pill">Nairobi Made</span>
            </motion.div>
          </div>

          {/* Right Column — Product Image */}
          <motion.div className="hero-product" variants={productReveal}>
            <div className="hero-product-glow" />
            <img
              src="/products/mango-basil.png"
              alt="Té Kombucha — Mango & Basil"
              className="hero-product-img"
            />
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="hero-scroll-indicator"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          <div className="scroll-indicator">
            <div className="scroll-dot" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
