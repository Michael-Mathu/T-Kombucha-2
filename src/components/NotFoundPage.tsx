import { Link } from 'react-router-dom';
import { usePageTitle } from '../utils/usePageTitle';

export default function NotFoundPage() {
  usePageTitle('Page Not Found');

  return (
    <div className="notfound-page">
      <span className="section-badge">404</span>
      <h1 className="mega-title">Lost <span className="accent squiggle">culture</span></h1>
      <p className="notfound-text">
        This page doesn't exist — but our brews do.
      </p>
      <Link to="/" className="btn-accent">
        Back to home
      </Link>
    </div>
  );
}
