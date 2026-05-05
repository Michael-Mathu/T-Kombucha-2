import { useEffect } from 'react';

/** Sets `document.title` for the current page — improves SEO and tab readability. */
export function usePageTitle(subtitle?: string) {
  useEffect(() => {
    document.title = subtitle
      ? `${subtitle} — Te · Kombucha`
      : 'Te · Kombucha — Live Balanced, Sip Real';
  }, [subtitle]);
}
