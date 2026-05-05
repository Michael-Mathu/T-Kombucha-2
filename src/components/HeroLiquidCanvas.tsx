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

  return (
    <section className="hero">
      {/* Living SVG fermentation canvas */}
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
            <stop offset="0%" stopColor="var(--ferment-glow)" stopOpacity="0.5" />
            <stop offset="50%" stopColor="var(--brew-copper)" stopOpacity="0.2" />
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

      {/* Copy */}
      <div className="hero-content">
        <motion.h1
          className="headline-xl hero-headline"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1], delay: 0.2 }}
        >
          Live Balanced,
          <br />
          Sip Real.
        </motion.h1>

        <motion.p
          className="text-body hero-subhead"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1], delay: 0.45 }}
        >
          Craft brewed for the city that breathes. Raw culture. No shortcuts.
          <br />
          Welcome to your ritual.
        </motion.p>

        <motion.div
          className="hero-cta-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1], delay: 0.7 }}
        >
          <a href="#shop" className="btn-primary">
            Explore Flavors
          </a>
          <a href="#process" className="btn-ghost">
            The Living Brew
          </a>
        </motion.div>
      </div>
    </section>
  );
}
