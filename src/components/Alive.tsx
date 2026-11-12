import { useId } from 'react';

/** A looping ticker. The list is rendered twice so the loop is seamless. */
export function Marquee({
  items,
  tone = 'ink',
  reverse = false,
}: {
  items: string[];
  tone?: 'ink' | 'mango';
  reverse?: boolean;
}) {
  const group = (hidden: boolean) => (
    <div className="marquee-group" aria-hidden={hidden || undefined}>
      {/* Repeat so one group is always wider than the screen */}
      {[...items, ...items].map((item, i) => (
        <span key={i} className="marquee-item">{item}</span>
      ))}
    </div>
  );

  return (
    <div className={`marquee ${tone === 'mango' ? 'is-mango' : ''} ${reverse ? 'is-reverse' : ''}`}>
      <div className="marquee-track">
        {group(false)}
        {group(true)}
      </div>
    </div>
  );
}

/** A drifting wave that joins two colour blocks. `from` is the block above, `to` the block below. */
export function WaveEdge({ from, to }: { from: string; to: string }) {
  return (
    <div className="wave-edge" style={{ background: from }} aria-hidden="true">
      <svg viewBox="0 0 2400 60" preserveAspectRatio="none">
        <path
          fill={to}
          d="M0 30 C 100 0, 200 60, 300 30 S 500 0, 600 30 S 800 60, 900 30 S 1100 0, 1200 30 S 1400 60, 1500 30 S 1700 0, 1800 30 S 2000 60, 2100 30 S 2300 0, 2400 30 V 60 H 0 Z"
        />
      </svg>
    </div>
  );
}

/** A round badge with text running around its edge. */
export function SpinSticker({ text, core = 'Té', className = '' }: { text: string; core?: string; className?: string }) {
  const id = useId();
  return (
    <div className={`spin-sticker ${className}`} aria-hidden="true">
      <svg className="spin-text" viewBox="0 0 120 120">
        <defs>
          <path id={id} d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0" />
        </defs>
        <text>
          <textPath href={`#${id}`}>{text}</textPath>
        </text>
      </svg>
      <span className="spin-core">{core}</span>
    </div>
  );
}
