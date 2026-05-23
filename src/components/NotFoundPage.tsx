import { Link } from 'react-router-dom';
import { usePageTitle } from '../utils/usePageTitle';

export default function NotFoundPage() {
  usePageTitle('Page Not Found');

  return (
    <div className="noise-overlay" style={{ padding: '8rem 2rem', textAlign: 'center', minHeight: '70vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'var(--base)' }}>
      <span className="section-badge">404</span>
      <h1 className="mega-title" style={{ marginTop: '1.5rem', marginBottom: '1.5rem' }}>Lost <span className="accent">Culture</span></h1>
      <p className="text-body" style={{ margin: '0 auto 2.5rem', maxWidth: '40ch' }}>
        This page doesn't exist — but our brews do.
      </p>
      <Link to="/" className="btn-accent">
        Back to Home
      </Link>
    </div>
  );
}
