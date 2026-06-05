import { ChevronLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePageTitle } from '../utils/usePageTitle';
import './LegalPage.css';

export default function TermsPage() {
  usePageTitle('Terms of Service');

  return (
    <div className="legal-page noise-overlay">
      <div className="container">
        <header className="page-header">
          <Link to="/" className="back-link">
            <ChevronLeft size={20} />
            Back to Brews
          </Link>
          <div className="header-content">
            <span className="section-badge">Legal</span>
            <h1 className="mega-title">Terms of <span className="accent">Service</span></h1>
            <p className="page-subtitle">Last updated: May 2026</p>
          </div>
        </header>

        <div className="legal-content">
          <section>
            <h2>1. General</h2>
            <p>By accessing and using the Té · Kombucha website, you agree to be bound by these Terms of Service. Té · Kombucha is a brand operated in Nairobi, Kenya.</p>
          </section>

          <section>
            <h2>2. Products</h2>
            <p>All products listed are subject to availability. Prices are displayed in Kenyan Shillings (KSh) and include applicable taxes. We reserve the right to update pricing without prior notice.</p>
          </section>

          <section>
            <h2>3. Orders &amp; Delivery</h2>
            <p>Orders are placed via WhatsApp and confirmed upon receipt of payment. Delivery times vary based on location within Nairobi. We ship our products cold to preserve quality; please refrigerate upon receipt.</p>
          </section>

          <section>
            <h2>4. Returns &amp; Refunds</h2>
            <p>Due to the perishable nature of our products, we do not accept returns. If your order arrives damaged or compromised, contact us within 24 hours with photos for a replacement or refund.</p>
          </section>

          <section>
            <h2>5. Intellectual Property</h2>
            <p>All content on this website — including text, images, logos, and design — is the property of Té · Kombucha and may not be reproduced without written permission.</p>
          </section>

          <section>
            <h2>6. Limitation of Liability</h2>
            <p>Té · Kombucha is a naturally fermented product containing trace amounts of alcohol (&lt;0.5% ABV). Consume responsibly. We are not liable for any adverse reactions resulting from allergies or sensitivities to ingredients listed on our product labels.</p>
          </section>

          <section>
            <h2>7. Contact</h2>
            <p>Questions about these terms? Reach us at <a href="mailto:thebrewalchemists@gmail.com">thebrewalchemists@gmail.com</a>.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
