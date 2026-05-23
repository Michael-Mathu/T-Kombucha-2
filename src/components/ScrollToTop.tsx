import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  // Scroll to hash or top on route/location change
  useEffect(() => {
    if (hash) {
      const id = hash.substring(1);
      
      // Polling loop to wait for lazy-loaded components to render target elements in the DOM
      let retries = 0;
      const interval = setInterval(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          clearInterval(interval);
        } else if (retries > 30) { // Limit to 3 seconds max (30 * 100ms)
          clearInterval(interval);
        }
        retries++;
      }, 100);

      return () => clearInterval(interval);
    } else {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: pathname === '/' ? 'smooth' : 'instant'
      });
    }
  }, [pathname, hash]);

  // Intercept click events to ensure same-page hash scrolling works every single time
  useEffect(() => {
    const handleHashClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a');
      
      if (!anchor) return;
      
      const href = anchor.getAttribute('href');
      if (!href) return;

      // Extract path and hash
      const isInternalHash = href.startsWith('/#') || href.startsWith('#');
      if (isInternalHash) {
        const parts = href.split('#');
        const targetPath = parts[0] || '/';
        const id = parts[1];

        // Only intercept if we are already on the target path (e.g. home page "/")
        const currentCleanPath = window.location.pathname;
        if (currentCleanPath === targetPath || (currentCleanPath === '/' && targetPath === '')) {
          if (id) {
            const element = document.getElementById(id);
            if (element) {
              e.preventDefault();
              // Update URL hash without causing reload
              window.history.pushState(null, '', href);
              element.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          } else {
            // Scroll to top
            e.preventDefault();
            window.history.pushState(null, '', targetPath);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }
      } else if (href === '/' && window.location.pathname === '/') {
        // If clicking home link and already on home page, scroll to top smoothly
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    document.addEventListener('click', handleHashClick, { capture: true });
    return () => document.removeEventListener('click', handleHashClick, { capture: true });
  }, []);

  return null;
}

