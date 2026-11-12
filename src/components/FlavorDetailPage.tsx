import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  Leaf,
  Droplet,
  Sparkles,
  ShoppingBag,
  Check
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useCartStore } from '../store/useCartStore';
import { usePageTitle } from '../utils/usePageTitle';
import { LiquidRipple } from './LiquidRipple';
import './FlavorDetailPage.css';

const fmt = (n: number) => n.toLocaleString('en-KE');

/* Sensory copy for each flavour: what you smell, taste and remember.
   The founder notes are quotes, so the people named should approve any change. */
interface ExtraFlavorData {
  profile: string;
  notes: { title: string; description: string; icon: React.ReactNode }[];
  founderNote: {
    author: string;
    role: string;
    text: string;
  };
}

const EXTRA_FLAVOR_DATA: Record<string, ExtraFlavorData> = {
  'hibiscus-strawberry': {
    profile: 'A crisp, tart floral wave of hibiscus that softens into the juicy sweetness of fresh strawberries. Clean, sharp, and finished dry.',
    notes: [
      { title: 'On the nose', description: 'Floral and bright, with a lift of red berry.', icon: <Sparkles size={20} /> },
      { title: 'On the tongue', description: 'Tart hibiscus first, then ripe strawberry.', icon: <Droplet size={20} /> },
      { title: 'On the finish', description: 'Clean and dry.', icon: <Leaf size={20} /> },
    ],
    founderNote: {
      author: 'Jesse Hook',
      role: 'Head of Brew',
      text: 'Most berry drinks are loud and artificial. We wanted a flavour that was elegant and deeply aromatic. Hibiscus brings a sharp, crimson tartness and a floral note that cuts right through the richness of fermented tea. Layered with the soft sweetness of real strawberries, it is light, it is vibrant, and it gets your attention the second you open the bottle.'
    },
  },
  'mango-basil': {
    profile: 'Velvet mango sweetness, cleaned up by a crisp, green herbal finish. Refreshing, tropical, and balanced so it never tastes overly sweet.',
    notes: [
      { title: 'On the nose', description: 'Sun-ripe mango with a green, herbal edge.', icon: <Sparkles size={20} /> },
      { title: 'On the tongue', description: 'Velvet mango sweetness, lifted by basil.', icon: <Droplet size={20} /> },
      { title: 'On the finish', description: 'Crisp and green. Never overly sweet.', icon: <Leaf size={20} /> },
    ],
    founderNote: {
      author: 'Jerome Njihia',
      role: 'Founder',
      text: 'We wanted a flavour that felt like a landscape. Mango & Basil was not just about putting fruit in a bottle; it was about that moment when the sun hits the orchards and the air turns thick with sweetness. We paired the rich, unapologetic sweetness of ripe mango with a sharp, grounding herbal note. It is a careful balance, the high note of the fruit resting on a deep, structured base. It feels familiar, but the moment it hits your tongue you realise it is something new.'
    },
  },
  'lemon-ginger': {
    profile: 'A sharp, awakening kick of spicy ginger, cut and brightened by the clean citrus bite of fresh lemon. Crisp, intense, and very refreshing.',
    notes: [
      { title: 'On the nose', description: 'Fresh lemon zest and a warm hint of ginger.', icon: <Sparkles size={20} /> },
      { title: 'On the tongue', description: 'Spicy ginger heat, brightened by lemon.', icon: <Droplet size={20} /> },
      { title: 'On the finish', description: 'Crisp, bright and a little intense.', icon: <Leaf size={20} /> },
    ],
    founderNote: {
      author: 'James Gatihi',
      role: 'Co-Founder',
      text: 'Lemon and ginger is a classic pairing, which meant we had to get it exactly right to make it stand out. We did not want a hint of ginger; we wanted the raw, fiery kick of the root. We balanced that heat with the bracing brightness of fresh lemon. It is sharp, it wakes up your senses, and there is nowhere for imperfections to hide. This is the brew we drink when we need focus.'
    },
  }
};

export default function FlavorDetailPage() {
  const { id } = useParams<{ id: string }>();
  const product = PRODUCTS.find((p) => p.id === id);
  const extra = id ? EXTRA_FLAVOR_DATA[id] : null;

  usePageTitle(product ? product.name : 'Flavour details');

  const addItem = useCartStore((s) => s.addItem);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  if (!product || !extra) {
    return (
      <div className="flavor-not-found">
        <div className="container">
          <span className="section-badge">Not found</span>
          <h1 className="mega-title" style={{ marginTop: '1rem' }}>Flavour <span className="accent">unknown</span></h1>
          <p className="text-body" style={{ margin: '1.5rem auto 2.5rem', textAlign: 'center' }}>
            We haven't brewed this flavour yet, but we have three others.
          </p>
          <Link to="/#shop" className="btn-accent">Back to the shop</Link>
        </div>
      </div>
    );
  }

  const variant = product.variants[selectedVariantIdx];
  const [titleFirst, titleSecond] = product.name.split('&');

  const handleAddToCart = () => {
    addItem(product, variant);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  };

  return (
    <div
      className="flavor-detail-page noise-overlay"
      style={{ '--flavor-color-glow': product.color } as React.CSSProperties}
    >
      <div className="container">
        <header className="page-header flavor-header">
          <Link to="/#shop" className="back-link">
            <ChevronLeft size={20} />
            All flavours
          </Link>
        </header>

        <div className="flavor-detail-grid">
          {/* Visual */}
          <motion.div
            className="flavor-visual-col"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className={`detail-orb-wrap ${product.cutout ? 'has-cutout' : ''}`}>
              <img
                src={product.cutout ?? product.image}
                alt={`${product.name} kombucha`}
                className="detail-bottle-img"
                width={800}
                height={800}
              />
              {variant.inventoryCount <= 10 && (
                <span className="low-stock-badge">Small batch, limited</span>
              )}
            </div>
          </motion.div>

          {/* Context */}
          <motion.div
            className="flavor-context-col"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1], delay: 0.1 }}
          >
            <div className="context-header">
              <span className="section-badge">{product.benefit} ritual</span>
              <h1 className="mega-title flavor-title">
                {titleFirst}
                <span className="accent">
                  &amp; {titleSecond}
                </span>
              </h1>
            </div>

            <p className="detail-profile-desc">
              {extra.profile}
            </p>

            <div className="detail-meta-specs">
              <div className="spec-item">
                <span className="spec-label">Ferment</span>
                <span className="spec-val">14–21 days</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Style</span>
                <span className="spec-val">Raw, live culture</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Serve</span>
                <span className="spec-val">Ice-cold</span>
              </div>
            </div>

            {/* Buying box */}
            <div className="detail-buying-box">
              <div className="size-selector-row">
                <span className="size-selector-label">Size</span>
                <div className="size-pills" role="group" aria-label="Choose size">
                  {product.variants.map((v, idx) => (
                    <button
                      key={v.id}
                      className={`size-btn ${selectedVariantIdx === idx ? 'active' : ''}`}
                      onClick={() => setSelectedVariantIdx(idx)}
                      aria-pressed={selectedVariantIdx === idx}
                    >
                      <span>{v.packSize === '500ml' ? 'Bottle' : '6-pack'}</span>
                      <small>{v.packSize === '500ml' ? '500ml' : '6 × 500ml'}</small>
                    </button>
                  ))}
                </div>
              </div>

              <div className="buying-footer">
                <div className="price-display">
                  <span className="price-label">Price</span>
                  <span className="price-amt">KSh {fmt(variant.price)}</span>
                </div>

                <LiquidRipple className="buying-btn-ripple">
                  <button
                    className={`btn-accent buy-button ${justAdded ? 'success' : ''}`}
                    onClick={handleAddToCart}
                    disabled={justAdded}
                  >
                    <AnimatePresence mode="wait">
                      {justAdded ? (
                        <motion.span
                          key="success"
                          className="btn-inner-wrap"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                        >
                          <Check size={18} />
                          Added
                        </motion.span>
                      ) : (
                        <motion.span
                          key="idle"
                          className="btn-inner-wrap"
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                        >
                          <ShoppingBag size={18} />
                          Add to bag
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </LiquidRipple>
              </div>
              <p className="buying-note">Delivery KSh 300 in Nairobi, free over KSh 3,000. Keep refrigerated.</p>
            </div>
          </motion.div>
        </div>

        {/* Tasting notes */}
        <section className="detail-functional-section">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-badge">Tasting notes</span>
            <h2 className="section-title">What to expect</h2>
          </motion.div>

          <div className="benefits-cards-grid">
            {extra.notes.map((note, i) => (
              <motion.div
                key={i}
                className="benefit-detail-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <div className="benefit-icon-ring" style={{ color: product.color }}>
                  {note.icon}
                </div>
                <h3>{note.title}</h3>
                <p>{note.description}</p>
              </motion.div>
            ))}
          </div>
          <p className="detail-ritual">{product.description.ritual}</p>
        </section>

        {/* Founder note */}
        <motion.section
          className="detail-quote-section"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="quote-icon-wrap" style={{ color: product.color }} aria-hidden="true">“</div>
          <blockquote>
            <p className="quote-text">{extra.founderNote.text}</p>
            <cite className="quote-cite">
              <span className="author-name">{extra.founderNote.author}</span>
              <span className="author-role">{extra.founderNote.role}</span>
            </cite>
          </blockquote>
        </motion.section>
      </div>

      {/* Sticky buy bar: phones only */}
      <div className="mobile-buy-bar">
        <div className="mobile-buy-price">
          <span className="price-label">{variant.packSize === '500ml' ? 'Bottle' : '6-pack'}</span>
          <span className="price-amt">KSh {fmt(variant.price)}</span>
        </div>
        <button
          className="btn-accent mobile-buy-btn"
          onClick={handleAddToCart}
          disabled={justAdded}
        >
          {justAdded ? <Check size={18} /> : <ShoppingBag size={18} />}
          {justAdded ? 'Added' : 'Add to bag'}
        </button>
      </div>
    </div>
  );
}
