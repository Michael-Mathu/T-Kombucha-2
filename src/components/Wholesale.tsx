import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Package, 
  History, 
  Download, 
  ChevronRight, 
  Plus, 
  ShoppingBag,
  ExternalLink,
  ChevronLeft
} from 'lucide-react';
import { Link, Navigate } from 'react-router-dom';
import { useWholesaleAuthStore } from '../store/useWholesaleAuthStore';
import { useWholesaleCartStore } from '../store/useWholesaleCartStore';
import { PRODUCTS } from '../data/products';
import { MOCK_WHOLESALE_ORDERS } from '../data/wholesaleOrders';
import { usePageTitle } from '../utils/usePageTitle';
import WholesaleOrderBuilder from './WholesaleOrderBuilder';
import './Wholesale.css';

function WholesaleProductGrid() {
  const addItem = useWholesaleCartStore((s) => s.addItem);

  return (
    <div className="wholesale-grid">
      {PRODUCTS.filter(p => p.wholesale).map((product) => (
        <motion.div 
          key={product.id}
          className="wholesale-card frosted"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="w-card-header" style={{ borderBottomColor: product.color }}>
            <div className="w-flavor-info">
              <h3>{product.name}</h3>
              <span className="w-stock-whisper">Available: {product.batchStatus.totalBottles} units</span>
            </div>
          </div>

          <div className="w-variants">
            {/* Case 12x500ml */}
            <div className="w-variant-row">
              <div className="v-label">
                <span>Case 12×500ml</span>
                <small>KSh {product.wholesale?.case12Price.toLocaleString()}</small>
              </div>
              <button 
                className="btn-add-w" 
                onClick={() => addItem({
                  id: `${product.id}-c12`,
                  productId: product.id,
                  name: product.name,
                  variant: 'Case 12x500ml',
                  price: product.wholesale!.case12Price,
                  quantity: 1,
                  color: product.color
                })}
              >
                <Plus size={16} />
              </button>
            </div>

            {/* Case 6x750ml */}
            <div className="w-variant-row">
              <div className="v-label">
                <span>Case 6×750ml</span>
                <small>KSh {product.wholesale?.case6Price.toLocaleString()}</small>
              </div>
              <button 
                className="btn-add-w"
                onClick={() => addItem({
                  id: `${product.id}-c6`,
                  productId: product.id,
                  name: product.name,
                  variant: 'Case 6x750ml',
                  price: product.wholesale!.case6Price,
                  quantity: 1,
                  color: product.color
                })}
              >
                <Plus size={16} />
              </button>
            </div>

            {/* Keg if available */}
            {product.wholesale?.kegAvailable && (
              <div className="w-variant-row">
                <div className="v-label">
                  <span>20L Keg</span>
                  <small>Price on Request</small>
                </div>
                <button className="btn-add-w disabled" disabled>
                  <Plus size={16} />
                </button>
              </div>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default function Wholesale() {
  usePageTitle('Partner Portal');
  const { isAuthenticated, partnerName, logout } = useWholesaleAuthStore();
  const cartItems = useWholesaleCartStore((s) => s.items);
  const [isBuilderOpen, setIsBuilderOpen] = useState(false);

  if (!isAuthenticated) {
    return <Navigate to="/partnership" replace />;
  }

  return (
    <div className="wholesale-dashboard noise-overlay">
      <div className="container">
        <header className="dashboard-header">
          <div className="header-top">
            <Link to="/" className="back-link">
              <ChevronLeft size={20} />
              Back to Store
            </Link>
            <button className="logout-btn" onClick={logout}>Sign Out</button>
          </div>
          
          <div className="greeting-row">
            <div className="greeting-text">
              <span className="section-badge">Partner Portal</span>
              <h1>Welcome back, {partnerName}</h1>
              <p>Your current order cycle closes this Friday at 4:00 PM.</p>
            </div>
            
            <button className="order-summary-pill" onClick={() => setIsBuilderOpen(true)}>
              <ShoppingBag size={20} />
              <span>{cartItems.length} items in builder</span>
              <ChevronRight size={16} />
            </button>
          </div>
        </header>

        <div className="dashboard-content">
          {/* Main Actions Grid */}
          <div className="dashboard-grid-layout">
            <section className="catalog-section">
              <div className="section-title-row">
                <Package size={20} />
                <h2>Bulk Product Catalog</h2>
              </div>
              <WholesaleProductGrid />
            </section>

            <aside className="dashboard-sidebar">
              {/* Order History */}
              <section className="sidebar-section">
                <div className="section-title-row">
                  <History size={18} />
                  <h3>Recent Requests</h3>
                </div>
                <div className="history-list">
                  {MOCK_WHOLESALE_ORDERS.map((order) => (
                    <div key={order.id} className="history-card frosted">
                      <div className="h-card-top">
                        <span className="h-id">{order.id}</span>
                        <span className={`h-status ${order.status.toLowerCase()}`}>{order.status}</span>
                      </div>
                      <div className="h-items">
                        {order.items.map((item, idx) => (
                          <span key={idx}>{item.quantity}x {item.name}</span>
                        ))}
                      </div>
                      <div className="h-footer">
                        <span>KSh {order.total.toLocaleString()}</span>
                        <button className="btn-reorder">Reorder</button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Brand Assets */}
              <section className="sidebar-section">
                <div className="section-title-row">
                  <Download size={18} />
                  <h3>Brand Assets</h3>
                </div>
                <div className="assets-grid">
                  <a href="#" className="asset-link frosted">
                    <div className="asset-info">
                      <span>Menu Inserts</span>
                      <small>PDF • 2.4MB</small>
                    </div>
                    <ExternalLink size={14} />
                  </a>
                  <a href="#" className="asset-link frosted">
                    <div className="asset-info">
                      <span>Product Shots</span>
                      <small>ZIP • 140MB</small>
                    </div>
                    <ExternalLink size={14} />
                  </a>
                  <a href="#" className="asset-link frosted">
                    <div className="asset-info">
                      <span>Guidelines</span>
                      <small>PDF • 5.1MB</small>
                    </div>
                    <ExternalLink size={14} />
                  </a>
                </div>
              </section>
            </aside>
          </div>
        </div>
      </div>

      <WholesaleOrderBuilder 
        isOpen={isBuilderOpen} 
        onClose={() => setIsBuilderOpen(false)} 
      />
    </div>
  );
}
