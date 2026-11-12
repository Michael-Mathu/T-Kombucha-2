import { useEffect, useRef } from 'react';
import { useFlavorStore, type Flavor } from '../store/useFlavorStore';

/* Flavour colours match the tokens in index.css so bubbles agree with the cards */
const FLAVOR_COLORS: Record<Flavor, { r: number, g: number, b: number }> = {
  default: { r: 21, g: 122, b: 80 },   // leaf green (swapped for the light-on-dark leaf in dark mode)
  mango: { r: 232, g: 163, b: 61 },
  hibiscus: { r: 184, g: 39, b: 63 },
  lemon: { r: 156, g: 184, b: 60 },
};
const DEFAULT_DARK = { r: 95, g: 203, b: 149 };

const defaultForTheme = () =>
  document.documentElement.getAttribute('data-theme') === 'dark' ? DEFAULT_DARK : FLAVOR_COLORS.default;

class Bubble {
  x: number = 0;
  y: number = 0;
  size: number = 0;
  speed: number = 0;
  wobble: number = 0;
  wobbleSpeed: number = 0;
  opacity: number = 0;

  constructor(canvasWidth: number, canvasHeight: number) {
    this.reset(canvasWidth, canvasHeight, true);
  }

  reset(canvasWidth: number, canvasHeight: number, initial = false) {
    this.x = Math.random() * canvasWidth;
    this.y = initial ? Math.random() * canvasHeight : canvasHeight + 20;
    this.size = 2 + Math.random() * 8; 
    this.speed = 0.5 + Math.random() * 1.5; // Slower, floating
    this.wobble = Math.random() * Math.PI * 2;
    this.wobbleSpeed = 0.02 + Math.random() * 0.05; // Gentle wobble
    this.opacity = 0.15 + Math.random() * 0.35;
  }

  update(canvasWidth: number, canvasHeight: number) {
    this.y -= this.speed;
    this.wobble += this.wobbleSpeed;
    this.x += Math.sin(this.wobble) * 0.6;

    if (this.y < -20) {
      this.reset(canvasWidth, canvasHeight);
    }
  }
}

export default function EffervescenceCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeFlavor = useFlavorStore((s) => s.activeFlavor);
  const currentColor = useRef({ ...FLAVOR_COLORS.default });
  const targetColor = useRef({ ...FLAVOR_COLORS.default });
  const alphaRef = useRef(0.15);

  useEffect(() => {
    targetColor.current = activeFlavor === 'default' ? defaultForTheme() : FLAVOR_COLORS[activeFlavor];
  }, [activeFlavor]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Cache the alpha value once on mount to avoid getComputedStyle in the loop
    const style = getComputedStyle(document.documentElement);
    alphaRef.current = parseFloat(style.getPropertyValue('--bubble-alpha')) || 0.15;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId = 0;
    let particles: Bubble[] = [];
    const particleCount = window.innerWidth < 768 ? 40 : 100;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      // Re-randomize positions on resize but don't clear the array if it exists to avoid visual jump
      if (particles.length === 0) {
        particles = Array.from({ length: particleCount }, () => new Bubble(canvas.width, canvas.height));
      } else {
        particles.forEach(p => {
          if (p.x > canvas.width) p.x = Math.random() * canvas.width;
          if (p.y > canvas.height) p.y = Math.random() * canvas.height;
        });
      }
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const animate = () => {
      const baseAlpha = alphaRef.current;

      // Follow the theme while no flavour is active
      if (useFlavorStore.getState().activeFlavor === 'default') {
        targetColor.current = defaultForTheme();
      }

      // Smooth color transition
      currentColor.current.r += (targetColor.current.r - currentColor.current.r) * 0.05;
      currentColor.current.g += (targetColor.current.g - currentColor.current.g) * 0.05;
      currentColor.current.b += (targetColor.current.b - currentColor.current.b) * 0.05;

      const { r, g, b } = currentColor.current;
      const colorStr = `rgba(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)}, `;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.update(canvas.width, canvas.height);
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = colorStr + `${p.opacity * baseAlpha * 5})`; 
        ctx.fill();
      });

      if (!reduceMotion) animationFrameId = requestAnimationFrame(animate);
    };

    const onVisibility = () => {
      if (reduceMotion) return;
      if (document.hidden) cancelAnimationFrame(animationFrameId);
      else animationFrameId = requestAnimationFrame(animate);
    };

    animate();
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
        opacity: 0.7
      }}
    />
  );
}
