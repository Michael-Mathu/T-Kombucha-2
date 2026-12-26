import { ChevronLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePageTitle } from '../utils/usePageTitle';
import './LegalPage.css';

export default function PrivacyPage() {
  usePageTitle('Privacy Policy');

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
            <h1 className="mega-title">Privacy <span className="accent">Policy</span></h1>
            <p className="page-subtitle">Last updated: December 2026</p>
          </div>
        </header>

        <div className="legal-content">
          <section>
            <h2>Information We Collect</h2>
            <p>When you visit our site, we may collect basic analytics data including pages viewed, browser type, and device information. When you place an order, ask us a question, apply to stock Té or join our email list, we collect what you type: name, phone number, email and delivery address. Website forms are emailed to us through Web3Forms, a third-party form service, so your details pass through their systems. If you order on WhatsApp, WhatsApp also processes your message.</p>
          </section>

          <section>
            <h2>How We Use Your Information</h2>
            <p>We use your information to process and deliver orders, respond to your inquiries, and improve our products and website experience. We do not sell or share your personal data with third parties for marketing purposes.</p>
          </section>

          <section>
            <h2>Cookies &amp; Analytics</h2>
            <p>Our site uses minimal essential cookies for functionality. We do not use third-party tracking cookies. Any analytics we collect are anonymised and used solely to improve the user experience.</p>
          </section>

          <section>
            <h2>Data Retention</h2>
            <p>We retain order data for the duration required by Kenyan tax law. You may request deletion of your personal data at any time by contacting us.</p>
          </section>

          <section>
            <h2>Your Rights</h2>
            <p>Under the Kenya Data Protection Act 2019, you have the right to access, correct, or delete your personal data. Contact us at <a href="mailto:thebrewalchemists@gmail.com">thebrewalchemists@gmail.com</a> to exercise these rights.</p>
          </section>

          <section>
            <h2>Contact</h2>
            <p>For privacy-related inquiries, reach us at <a href="mailto:thebrewalchemists@gmail.com">thebrewalchemists@gmail.com</a>.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
