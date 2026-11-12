import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Plus, ArrowRight, Check } from 'lucide-react';
import { PRODUCTS, type ProductSKU, type ProductVariant } from '../data/products';
import { useCartStore } from '../store/useCartStore';
import { useFlavorStore, type Flavor } from '../store/useFlavorStore';
import { LiquidRipple } from './LiquidRipple';
import { usePageTitle } from '../utils/usePageTitle';

import './FlavorCarousel.css';

/* The three moods from the old "ritual compass", now shown on each card */
const MOODS: Record<string, string> = {
  'hibiscus-strawberry': 'Creative pause',
  'mango-basil': 'Focus & flow',
  'lemon-ginger': 'Unwind & restore',
};

const fmt = (n: number) => n.toLocaleString('en-KE');

export default function FlavorCarousel() {
  usePageTitle();
  const addItem = useCartStore((s) => s.addItem);
  const setActiveFlavor = useFlavorStore((s) => s.setActiveFlavor);

  return (
    <section className="carousel-section" id="shop">
      <div className="container">
        <motion.div
          className="shop-header"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        >
          <span className="section-mono">Our flavours</span>
          <h2 className="mega-title shop-mega-title">
            Three flavours,{' '}
            <span className="accent squiggle">brewed slowly.</span>
          </h2>
          <p className="shop-sub">
            Raw, live and bottled in small batches. Free delivery in Nairobi over KSh 3,000.
          </p>
        </motion.div>

        <div className="flavor-grid">
          {PRODUCTS.map((product, i) => (
            <FlavorCard
              key={product.id}
              product={product}
              index={i}
              addItem={addItem}
              setActiveFlavor={setActiveFlavor}
            />
          ))}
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
  const [added, setAdded] = useState(false);
  const variant = product.variants[selectedVariantIdx];
  const single = product.variants.find((v) => v.packSize === '500ml');

  return (
    <motion.article
      id={`product-card-${product.id}`}
      className="flavor-card"
      style={{ '--card-accent': product.color } as React.CSSProperties}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      onViewportEnter={() => {
        const id = product.id.split('-')[0] as Flavor;
        setActiveFlavor(id);
      }}
      whileHover={{ y: -10, rotate: index === 1 ? 0 : index === 0 ? -1.2 : 1.2 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20, delay: index * 0.06 }}
    >
      <Link
        to={`/flavor/${product.id}`}
        className="card-visual-link"
        aria-label={`View ${product.name} details`}
      >
        <div className={`card-visual ${product.cutout ? 'has-cutout' : ''}`}>
          <img
            src={product.cutout ?? product.image}
            alt={product.name}
            className="card-product-img"
            width={800}
            height={800}
            loading="lazy"
            decoding="async"
          />
          <span className="card-chip">
            <i className="card-chip-dot" />
            {MOODS[product.id] ?? product.benefit}
          </span>
          {variant.inventoryCount <= 10 && (
            <span className="low-stock-whisper">Small batch, limited</span>
          )}
          <div className="card-view-cta">
            <span>View details</span>
            <ArrowRight size={16} />
          </div>
        </div>
      </Link>

      <div className="card-body">
        <Link to={`/flavor/${product.id}`} className="card-name-link">
          <h3 className="card-name">{product.name}</h3>
        </Link>
        <p className="card-taste">{product.short}</p>

        <div className="variant-selector" role="group" aria-label={`${product.name} size`}>
          {product.variants.map((v: ProductVariant, idx: number) => {
            let label = v.packSize as string;
            let note = `KSh ${fmt(v.price)}`;
            if (v.packSize === '500ml') {
              label = 'Bottle';
            } else if (v.packSize === '6pk') {
              label = '6-pack';
              const singlePrice = single?.price ?? 250;
              const pct = Math.round(((singlePrice * 6 - v.price) / (singlePrice * 6)) * 100);
              note = `KSh ${fmt(v.price)} · save ${pct}%`;
            }
            return (
              <button
                key={v.id}
                className={`variant-btn ${selectedVariantIdx === idx ? 'active' : ''}`}
                onClick={() => setSelectedVariantIdx(idx)}
                aria-pressed={selectedVariantIdx === idx}
              >
                <span className="variant-label">{label}</span>
                <span className="variant-note">{note}</span>
              </button>
            );
          })}
        </div>

        <div className="card-footer">
          <span className="card-price">
            KSh {fmt(variant.price)}
            <span className="card-price-unit">
              {variant.packSize === '500ml' ? ' · 500ml' : variant.packSize === '6pk' ? ' · 6 × 500ml' : ''}
            </span>
          </span>
          <LiquidRipple className="add-btn-ripple">
            <button
              className="add-btn"
              onClick={() => {
                addItem(product, variant);
                setAdded(true);
                setTimeout(() => setAdded(false), 1400);
              }}
              aria-label={`Add ${product.name} ${variant.packSize} to bag`}
            >
              {added ? <Check size={16} strokeWidth={3} /> : <Plus size={16} strokeWidth={3} />}
              <span>{added ? 'Added' : 'Add to bag'}</span>
            </button>
          </LiquidRipple>
        </div>
      </div>
    </motion.article>
  );
}
