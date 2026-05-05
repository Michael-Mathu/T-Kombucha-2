import { Link } from 'react-router-dom';
import { usePageTitle } from '../utils/usePageTitle';

export default function NotFoundPage() {
  usePageTitle('Page Not Found');

  return (
    <div style={{ padding: '6rem 2rem', textAlign: 'center', minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <span className="section-tag">404</span>
      <h1 className="page-title" style={{ marginTop: '0.5rem' }}>Page Not Found</h1>
      <p className="text-body" style={{ margin: '1rem auto 2rem', maxWidth: '40ch' }}>
        This page doesn't exist — but our brews do.
      </p>
      <Link to="/" className="btn-primary">
        Back to Home
      </Link>
    </div>
  );
}
