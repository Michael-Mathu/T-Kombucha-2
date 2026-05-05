import { motion } from 'framer-motion';
import { Plus, Package } from 'lucide-react';
import { PRODUCTS, type ProductSKU } from '../data/products';
import { useCartStore } from '../store/useCartStore';
import { LiquidRipple } from './LiquidRipple';
import './ProductGridModular.css';

function ProductCard({ product, index }: { product: ProductSKU; index: number }) {
  const addItem = useCartStore((s) => s.addItem);

  return (
    <motion.article
      className="grid-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        duration: 0.6,
        ease: [0.23, 1, 0.32, 1],
        delay: index * 0.1,
      }}
    >
      <div
        className="grid-card-visual"
        style={{ '--card-accent': product.color } as React.CSSProperties}
      >
        <div className="grid-orb" />
        <img
          src={product.image}
          alt={product.name}
          className="grid-product-img"
          loading="lazy"
        />
        <span className="grid-benefit-tag">{product.benefit}</span>
      </div>

      <div className="grid-card-body">
        <div className="grid-card-top">
          <h3 className="grid-card-name">{product.name}</h3>
          <span className="grid-card-abv">{product.abvTrace} ABV</span>
        </div>

        <p className="grid-card-desc">{product.description.ritual}</p>

        <div className="grid-card-action">
          <span className="grid-card-price">${product.price.toFixed(2)}</span>
          <LiquidRipple className="grid-add-btn-ripple">
            <button
              className="grid-add-btn"
              onClick={() => addItem(product)}
              aria-label={`Add ${product.name}`}
            >
              <Plus size={16} strokeWidth={2} />
            </button>
          </LiquidRipple>
        </div>
      </div>
    </motion.article>
  );
}

export default function ProductGridModular() {
  return (
    <section className="product-grid-section" id="shop-grid">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        >
          <span className="section-tag">Full Collection</span>
          <h2 className="section-title">All Brews</h2>
        </motion.div>

        <div className="product-grid">
          {PRODUCTS.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        <motion.div 
          className="build-box-cta"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <div className="cta-content">
            <Package size={32} strokeWidth={1} className="cta-icon" />
            <div className="cta-text">
              <h3>Mix & Match Your Ritual</h3>
              <p>Save 15% when you build your own custom 12-pack box.</p>
            </div>
            <button className="btn-secondary">Build a Box</button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
