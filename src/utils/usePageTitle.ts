import { useEffect } from 'react';

/** Sets `document.title` for the current page — improves SEO and tab readability. */
export function usePageTitle(subtitle?: string) {
  useEffect(() => {
    document.title = subtitle
      ? `${subtitle} — Té · Kombucha`
      : 'Té · Kombucha — Live Balanced, Sip Real';
  }, [subtitle]);
}
