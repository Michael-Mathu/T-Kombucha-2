import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Plus, ArrowRight } from 'lucide-react';
import { PRODUCTS, type ProductSKU, type ProductVariant } from '../data/products';
import { useCartStore } from '../store/useCartStore';
import { useFlavorStore, type Flavor } from '../store/useFlavorStore';
import { LiquidRipple } from './LiquidRipple';
import { usePageTitle } from '../utils/usePageTitle';
import './FlavorCarousel.css';

const INTENTIONS = [
  { id: 'creative', label: 'Creative Pause', flavorId: 'hibiscus-strawberry', color: '#FF6B6B' },
  { id: 'focus', label: 'Focus & Flow', flavorId: 'mango-basil', color: '#1a8b5c' },
  { id: 'restore', label: 'Unwind & Restore', flavorId: 'lemon-ginger', color: '#b38a6a' }
];

export default function FlavorCarousel() {
  usePageTitle();
  const addItem = useCartStore((s) => s.addItem);
  const setActiveFlavor = useFlavorStore((s) => s.setActiveFlavor);
  const [activeIntention, setActiveIntention] = useState<string | null>(null);

  return (
    <section className="carousel-section" id="shop">
      <div className="container">
        {/* Gigi-style section header */}
        <motion.div
          className="shop-header"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        >
          <span className="section-mono">OUR FLAVOURS</span>
          <h2 className="mega-title shop-mega-title">
            ELEVATE YOUR{' '}
            <span className="accent">RITUAL</span>
          </h2>
        </motion.div>

        {/* Ritual Compass Selector */}
        <div className="ritual-compass-wrap">
          <p className="compass-question">What energy do you need for your next ritual?</p>
          <p className="compass-sub">Choose your intention, and we'll pair the flavor.</p>
          
          <div className="intention-pills">
            {INTENTIONS.map(intent => (
              <button
                key={intent.id}
                className={`intention-btn ${activeIntention === intent.id ? 'active' : ''}`}
                onClick={() => setActiveIntention(prev => prev === intent.id ? null : intent.id)}
                style={{
                  '--btn-accent-color': intent.color
                } as React.CSSProperties}
              >
                <span className="intent-dot" style={{ backgroundColor: intent.color }} />
                {intent.label}
              </button>
            ))}
            {activeIntention && (
              <button className="reset-btn" onClick={() => setActiveIntention(null)}>
                Show All
              </button>
            )}
          </div>
        </div>

        <div className="flavor-grid">
          {PRODUCTS.map((product, i) => {
            const isHighlighted = activeIntention === null || INTENTIONS.find(intent => intent.id === activeIntention)?.flavorId === product.id;
            const isDimmed = activeIntention !== null && INTENTIONS.find(intent => intent.id === activeIntention)?.flavorId !== product.id;
            return (
              <div 
                key={product.id}
                style={{
                  transition: 'all 0.5s cubic-bezier(0.23, 1, 0.32, 1)',
                  opacity: isDimmed ? 0.35 : 1,
                  filter: isDimmed ? 'grayscale(35%)' : 'none',
                  transform: isHighlighted && activeIntention !== null ? 'scale(1.03)' : 'scale(1)',
                  boxShadow: isHighlighted && activeIntention !== null ? `0 20px 40px rgba(0, 0, 0, 0.08), 0 0 30px ${product.color}25` : 'none',
                  borderRadius: '24px',
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                <FlavorCard
                  product={product}
                  index={i}
                  addItem={addItem}
                  setActiveFlavor={setActiveFlavor}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

interface FlavorCardProps {
  product: ProductSKU;
  index: number;
  addItem: (product: ProductSKU, variant: ProductVariant) => void;
  setActiveFlavor: (flavor: Flavor) => void;
}

function FlavorCard({ product, index, addItem, setActiveFlavor }: FlavorCardProps) {
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const variant = product.variants[selectedVariantIdx];

  return (
    <motion.article
      className="flavor-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      onViewportEnter={() => {
        const id = product.id.split('-')[0] as Flavor;
        setActiveFlavor(id);
      }}
      transition={{
        duration: 0.6,
        ease: [0.23, 1, 0.32, 1],
        delay: index * 0.1,
      }}
    >
      {/* Clickable product image linking to flavor detail page */}
      <Link
        to={`/flavor/${product.id}`}
        className="card-visual-link"
        aria-label={`View ${product.name} details`}
      >
        <div
          className="card-visual"
          style={{ '--card-accent': product.color } as React.CSSProperties}
        >
          <div className="card-orb" />
          <img
            src={product.image}
            alt={product.name}
            className="card-product-img"
            loading="lazy"
          />
          {variant.inventoryCount <= 10 && (
            <span className="low-stock-whisper">Small batch — limited</span>
          )}
          <div className="card-view-cta">
            <ArrowRight size={16} />
            <span>View Details</span>
          </div>
        </div>
      </Link>

      <div className="card-body">
        <Link to={`/flavor/${product.id}`} className="card-name-link">
          <h3 className="card-name">{product.name}</h3>
        </Link>
        <p className="card-taste">{product.description.taste}</p>

        {/* Benefit badge */}
        <div className="card-tags">
          <span className="card-benefit-tag" style={{ color: product.color }}>
            {product.benefit}
          </span>
          <span className="card-tag-pill">Raw & Alive</span>
          <span className="card-tag-pill">Live Cultures</span>
        </div>

        <div className="variant-selector">
          {product.variants.map((v: ProductVariant, idx: number) => (
            <button
              key={v.id}
              className={`variant-btn ${selectedVariantIdx === idx ? 'active' : ''}`}
              onClick={() => setSelectedVariantIdx(idx)}
              aria-label={`Select ${v.packSize}`}
            >
              {v.packSize}
            </button>
          ))}
        </div>

        <div className="card-footer">
          <span className="card-price">
            KSh {variant.price}
          </span>
          <LiquidRipple className="add-btn-ripple">
            <button
              className="add-btn"
              onClick={() => addItem(product, variant)}
              aria-label={`Add ${product.name} ${variant.packSize} to cold-box`}
            >
              <Plus size={16} strokeWidth={2.5} />
              <span>Add</span>
            </button>
          </LiquidRipple>
        </div>
      </div>
    </motion.article>
  );
}
