import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { PRODUCTS, type ProductSKU, type ProductVariant } from '../data/products';
import { useCartStore } from '../store/useCartStore';
import { useFlavorStore, type Flavor } from '../store/useFlavorStore';
import { LiquidRipple } from './LiquidRipple';
import { usePageTitle } from '../utils/usePageTitle';
import './FlavorCarousel.css';

export default function FlavorCarousel() {
  usePageTitle();
  const scrollRef = useRef<HTMLDivElement>(null);
  const addItem = useCartStore((s) => s.addItem);
  const setActiveFlavor = useFlavorStore((s) => s.setActiveFlavor);

  return (
    <section className="carousel-section" id="shop">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        >
          <span className="section-tag">The Collection</span>
          <h2 className="section-title">Find Your Ritual</h2>
          <p className="text-body section-subtitle">
            Each flavor is brewed with intention — raw, alive, and crafted for the city that never stops moving.
          </p>
        </motion.div>
      </div>

      <motion.div 
        className="carousel-track" 
        ref={scrollRef}
        drag="x"
        dragConstraints={scrollRef}
        dragElastic={0.2}
      >
        {PRODUCTS.map((product, i) => (
          <FlavorCard key={product.id} product={product} index={i} addItem={addItem} setActiveFlavor={setActiveFlavor} />
        ))}
      </motion.div>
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
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: '-10% 0px -10% 0px' }}
      onViewportEnter={() => {
        const id = product.id.split('-')[0] as Flavor;
        setActiveFlavor(id);
      }}
      transition={{
        duration: 0.6,
        ease: [0.23, 1, 0.32, 1],
        delay: index * 0.12,
      }}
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
      </div>

      <div className="card-body">
        <h3 className="card-name">{product.name}</h3>
        <p className="card-taste">{product.description.taste}</p>
        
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
              <Plus size={18} strokeWidth={2} />
              <span>Add to Cold-Box</span>
            </button>
          </LiquidRipple>
        </div>
      </div>
    </motion.article>
  );
}

