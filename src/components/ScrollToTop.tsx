import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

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
        behavior: 'instant'
      });
    }
  }, [pathname, hash]);

  return null;
}
