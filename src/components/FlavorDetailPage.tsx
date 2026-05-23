import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronLeft, 
  Sparkles, 
  Shield, 
  Activity, 
  ShoppingBag,
  Check
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useCartStore } from '../store/useCartStore';
import { usePageTitle } from '../utils/usePageTitle';
import { LiquidRipple } from './LiquidRipple';
import './FlavorDetailPage.css';

// Dynamic backstory and functional metadata for the core flavors
interface ExtraFlavorData {
  profile: string;
  benefits: {
    title: string;
    description: string;
    icon: React.ReactNode;
  }[];
  founderNote: {
    author: string;
    role: string;
    text: string;
  };
  ambientBg: {
    light: string;
    dark: string;
  };
}

const EXTRA_FLAVOR_DATA: Record<string, ExtraFlavorData> = {
  'hibiscus-strawberry': {
    profile: 'An elegant, crisp, and beautifully tart floral wave of hibiscus that softens into the juicy, bright sweetness of fresh strawberries. It’s clean, sharp, and has a sophisticated dry finish.',
    benefits: [
      {
        title: 'Cellular Recovery',
        description: 'Rich in anthocyanins that protect cells and fight oxidative stress.',
        icon: <Sparkles size={20} />
      },
      {
        title: 'Metabolic Balance',
        description: 'Active organic acids that support natural detoxification pathways.',
        icon: <Activity size={20} />
      },
      {
        title: 'Cardiovascular Support',
        description: 'Traditionally used botanical infusions that support healthy circulation.',
        icon: <Shield size={20} />
      }
    ],
    founderNote: {
      author: 'Jesse Hook',
      role: 'Head of Brew',
      text: 'Most berry drinks are loud and artificial. We wanted to build a flavor profile that was elegant and deeply aromatic. Hibiscus is a beautiful, striking ingredient—it brings this sharp, crimson tartness and a brilliant floral note that cuts right through the richness of fermented tea. By layering it with the soft, classic sweetness of real strawberries, we created a flavor that is incredibly sophisticated. It’s light, it’s vibrant, and it demands your attention the second you open the bottle.'
    },
    ambientBg: {
      light: 'radial-gradient(circle at 50% 50%, rgba(255, 105, 180, 0.04) 0%, rgba(255, 240, 245, 0.3) 100%)',
      dark: 'radial-gradient(circle at 30% 30%, rgba(255, 50, 100, 0.06) 0%, rgba(24, 10, 15, 0.95) 100%)'
    }
  },
  'mango-basil': {
    profile: 'A vibrant, sun-soaked entrance of velvet mango sweetness, immediately structured and cleaned up by a crisp, green herbal finish. It is refreshing, deeply tropical, and perfectly balanced so it never tastes overly sweet.',
    benefits: [
      {
        title: 'High-Contrast Energy',
        description: 'Natural enzymes and organic B-vitamins that stimulate vitality naturally.',
        icon: <Sparkles size={20} />
      },
      {
        title: 'Gut Health & Digestion',
        description: 'A living raw ferment packed with active organic acids to support gut flora.',
        icon: <Activity size={20} />
      },
      {
        title: 'Immune Support',
        description: 'Abundant natural antioxidants sourced from organic single-origin green tea.',
        icon: <Shield size={20} />
      }
    ],
    founderNote: {
      author: 'Jerome Njihia',
      role: 'Founder',
      text: 'We wanted a flavor that felt like a landscape. Mango Basin wasn’t just about putting fruit into a bottle; it was about capturing that specific moment when the sun hits the orchards and the air turns thick with sweetness. We paired the rich, unapologetic tropical sweetness of ripe mangoes with a sharp, grounding herbal undertone. It’s an architectural balance—the high note of the fruit resting perfectly on a deep, structured base. It feels familiar, but the moment it hits your tongue, you realize it’s something entirely new.'
    },
    ambientBg: {
      light: 'radial-gradient(circle at 50% 50%, rgba(255, 165, 0, 0.03) 0%, rgba(34, 139, 34, 0.03) 100%)',
      dark: 'radial-gradient(circle at 30% 30%, rgba(255, 120, 0, 0.05) 0%, rgba(13, 20, 18, 0.95) 100%)'
    }
  },
  'lemon-ginger': {
    profile: 'A sharp, awakening thunderbolt of spicy ginger heat, instantly cut and brightened by the clean, citrus bite of fresh lemon. It is crisp, intense, and incredibly refreshing.',
    benefits: [
      {
        title: 'Digestive Powerhouse',
        description: 'Natural gingerols and live cultures that actively stimulate digestion.',
        icon: <Activity size={20} />
      },
      {
        title: 'Anti-Inflammatory Shield',
        description: 'A potent functional botanical blend that defends daily resilience.',
        icon: <Shield size={20} />
      },
      {
        title: 'Mental Clarity',
        description: 'A sharp sensory kick that instantly clears brain fog and restores focus.',
        icon: <Sparkles size={20} />
      }
    ],
    founderNote: {
      author: 'James Gatihi',
      role: 'Co-Founder',
      text: 'Lemon and ginger is a classic pairing, which meant we had to execute it flawlessly to make it stand out. We didn\'t want a subtle hint of ginger; we wanted the raw, fiery, unmistakable kick of the root. We balanced that heat with the bracing, architectural brightness of fresh lemon. It’s a flavor engineered for clarity. It’s sharp, wakes up your senses, and it leaves absolutely nowhere for imperfections to hide. This is the brew we drink when we need focus.'
    },
    ambientBg: {
      light: 'radial-gradient(circle at 50% 50%, rgba(34, 139, 34, 0.02) 0%, rgba(139, 69, 19, 0.03) 100%)',
      dark: 'radial-gradient(circle at 30% 30%, rgba(26, 139, 92, 0.06) 0%, rgba(13, 20, 18, 0.95) 100%)'
    }
  }
};

export default function FlavorDetailPage() {
  const { id } = useParams<{ id: string }>();
  const product = PRODUCTS.find((p) => p.id === id);
  const extra = id ? EXTRA_FLAVOR_DATA[id] : null;

  usePageTitle(product ? product.name : 'Flavor Details');

  const addItem = useCartStore((s) => s.addItem);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  if (!product || !extra) {
    return (
      <div className="flavor-not-found">
        <div className="container">
          <span className="section-badge">Error</span>
          <h1 className="mega-title">Flavor <span className="accent">Unknown</span></h1>
          <p className="text-body" style={{ margin: '1.5rem auto 2.5rem', maxWidth: '40ch', textAlign: 'center' }}>
            We haven't brewed this flavor yet — but we have other alchemical combinations.
          </p>
          <Link to="/" className="btn-accent">Back to Shop</Link>
        </div>
      </div>
    );
  }

  const variant = product.variants[selectedVariantIdx];

  const handleAddToCart = () => {
    addItem(product, variant);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  };

  return (
    <div 
      className="flavor-detail-page noise-overlay"
      style={{
        '--theme-light-bg': extra.ambientBg.light,
        '--theme-dark-bg': extra.ambientBg.dark,
        '--flavor-color-glow': product.color
      } as React.CSSProperties}
    >
      <div className="container">
        {/* Navigation Row */}
        <header className="page-header flavor-header">
          <Link to="/" className="back-link">
            <ChevronLeft size={20} />
            Back to Brews
          </Link>
        </header>

        {/* Core Detail Grid */}
        <div className="flavor-detail-grid">
          {/* Visual Column */}
          <motion.div 
            className="flavor-visual-col"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="detail-orb-wrap frosted">
              <div 
                className="detail-glow-blur" 
                style={{ background: `radial-gradient(circle, ${product.color}35 0%, transparent 70%)` }}
              />
              <motion.img 
                src={product.image} 
                alt={product.name} 
                className="detail-bottle-img"
                initial={{ y: 15 }}
                animate={{ y: -15 }}
                transition={{
                  repeat: Infinity,
                  repeatType: "reverse",
                  duration: 4,
                  ease: "easeInOut"
                }}
              />
              {variant.inventoryCount <= 10 && (
                <span className="low-stock-badge">Small Batch • Limited Ready</span>
              )}
            </div>
          </motion.div>

          {/* Context Column */}
          <motion.div 
            className="flavor-context-col"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1], delay: 0.1 }}
          >
            <div className="context-header">
              <span className="section-badge">{product.benefit} Ritual</span>
              <h1 className="mega-title flavor-title">
                {product.name.split('&')[0]}
                <span className="accent">
                  & {product.name.split('&')[1]}
                </span>
              </h1>
            </div>

            <p className="detail-profile-desc">
              {extra.profile}
            </p>

            <div className="detail-meta-specs">
              <div className="spec-item">
                <span className="spec-label">Ferment Cycle</span>
                <span className="spec-val">{product.batchStatus.daysInPrimary} Days Raw</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Live Culture Status</span>
                <span className="spec-val">Active & Alive</span>
              </div>
            </div>

            {/* E-commerce Buying Core */}
            <div className="detail-buying-box frosted">
              <div className="size-selector-row">
                <span className="size-selector-label">Choose Vessel</span>
                <div className="size-pills">
                  {product.variants.map((v, idx) => (
                    <button
                      key={v.id}
                      className={`size-btn ${selectedVariantIdx === idx ? 'active' : ''}`}
                      onClick={() => setSelectedVariantIdx(idx)}
                    >
                      {v.packSize === '500ml' ? '500ml Single' : '6-Pack Case'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="buying-footer">
                <div className="price-display">
                  <span className="price-label">Price</span>
                  <span className="price-amt">KSh {variant.price.toLocaleString()}</span>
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
                          Added to Cold-Box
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
                          Add to Cold-Box
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </LiquidRipple>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Benefits Section */}
        <section className="detail-functional-section">
          <motion.div 
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-badge">Properties</span>
            <h2 className="section-title">Functional Alignment</h2>
          </motion.div>

          <div className="benefits-cards-grid">
            {extra.benefits.map((benefit, i) => (
              <motion.div 
                key={i} 
                className="benefit-detail-card frosted"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <div className="benefit-icon-ring" style={{ color: product.color }}>
                  {benefit.icon}
                </div>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Founder Quote Section */}
        <motion.section 
          className="detail-quote-section frosted"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="quote-icon-wrap" style={{ color: product.color }}>“</div>
          <blockquote>
            <p className="quote-text">{extra.founderNote.text}</p>
            <cite className="quote-cite">
              <span className="author-name">{extra.founderNote.author}</span>
              <span className="author-role">{extra.founderNote.role}</span>
            </cite>
          </blockquote>
        </motion.section>
      </div>
    </div>
  );
}
