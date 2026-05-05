import React, { useState, useLayoutEffect } from 'react';

interface Ripple {
  id: number;
  x: number;
  y: number;
  size: number;
}

export const LiquidRipple: React.FC<{ children: React.ReactNode; className?: string }> = ({ 
  children, 
  className = "" 
}) => {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const addRipple = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    const newRipple = {
      id: Date.now(),
      x,
      y,
      size,
    };

    setRipples((prev) => [...prev, newRipple]);
  };

  useLayoutEffect(() => {
    if (ripples.length > 0) {
      const timer = setTimeout(() => {
        setRipples((prev) => prev.slice(1));
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [ripples]);

  return (
    <div 
      className={`liquid-wrap ${className}`} 
      onMouseDown={addRipple}
      style={{ position: 'relative', overflow: 'hidden', display: 'inline-block', width: '100%' }}
    >
      {children}
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="liquid-ripple"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: ripple.size,
            height: ripple.size,
          }}
        />
      ))}
    </div>
  );
};
