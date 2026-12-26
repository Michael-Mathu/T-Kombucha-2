import React, { Suspense, useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import MagneticNav from './components/MagneticNav';
import { captureEvent } from './utils/posthog';
import HeroLiquidCanvas from './components/HeroLiquidCanvas';
import FlavorCarousel from './components/FlavorCarousel';
import FulfillmentInfo from './components/FulfillmentInfo';
import LivingBrew from './components/LivingBrew';
import TeamSection from './components/TeamSection';
import ConnectionGrid from './components/ConnectionGrid';
import AskUs from './components/AskUs';
import CartDrawerSmooth from './components/CartDrawerSmooth';
import Footer from './components/Footer';
import EffervescenceCanvas from './components/EffervescenceCanvas';
import { ErrorBoundary } from './components/ErrorBoundary';
import ScrollToTop from './components/ScrollToTop';
import { useFlavorStore } from './store/useFlavorStore';
import { Marquee } from './components/Alive';

const TICKER = ['Raw & unfiltered', 'Live cultures', 'Brewed in Nairobi', 'Small batch', 'Real fruit', 'Nothing forced'];

/* Lazy-loaded sub-pages — only fetched when the route is visited */
const EventCalendarPage = React.lazy(() => import('./components/EventCalendarPage'));
const AboutPage = React.lazy(() => import('./components/AboutPage'));
const PartnershipPage = React.lazy(() => import('./components/PartnershipPage'));
const Wholesale = React.lazy(() => import('./components/Wholesale'));
const PrivacyPage = React.lazy(() => import('./components/PrivacyPage'));
const TermsPage = React.lazy(() => import('./components/TermsPage'));
const FlavorDetailPage = React.lazy(() => import('./components/FlavorDetailPage'));
const NotFoundPage = React.lazy(() => import('./components/NotFoundPage'));
const CheckoutPage = React.lazy(() => import('./components/CheckoutPage'));
const OrderTrackingPage = React.lazy(() => import('./components/OrderTrackingPage'));

function PageLoader() {
  return (
    <div style={{ padding: '6rem 2rem', textAlign: 'center', opacity: 0.6, color: 'var(--color-text-muted)' }}>
      Loading…
    </div>
  );
}

function PageTracker() {
  const location = useLocation();
  useEffect(() => {
    captureEvent('page_view', { path: location.pathname, search: location.search });
  }, [location]);
  return null;
}

/* Pages that render with the full app shell (nav + footer + cart).
   Defined at module level so a theme change does not remount the whole tree. */
function AppShell({ theme, toggleTheme }: { theme: string; toggleTheme: () => void }) {
  const { pathname } = useLocation();
  const setActiveFlavor = useFlavorStore((s) => s.setActiveFlavor);
  /* The hero has its own bubbles; the canvas runs on flavour pages only */
  const showBubbles = pathname.startsWith('/flavor/');

  /* Reset the bubble colour whenever the route changes */
  useEffect(() => {
    setActiveFlavor('default');
  }, [pathname, setActiveFlavor]);

  return (
    <div className="app-shell">
      {showBubbles && <EffervescenceCanvas />}
      <MagneticNav theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={
              <>
                <HeroLiquidCanvas />
                <Marquee items={TICKER} />
                <section className="reveal-section">
                  <FlavorCarousel />
                </section>
                <section className="reveal-section">
                  <FulfillmentInfo />
                </section>
                <section className="reveal-section">
                  <LivingBrew />
                </section>
                <section className="reveal-section">
                  <TeamSection compact />
                </section>
                <AskUs />
                <section className="reveal-section">
                  <ConnectionGrid />
                </section>
              </>
            } />
            <Route path="/events" element={<EventCalendarPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/partnership" element={<PartnershipPage />} />
            <Route path="/wholesale" element={<Wholesale />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/flavor/:id" element={<FlavorDetailPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <CartDrawerSmooth />
    </div>
  );
}

/* Standalone pages (checkout, order tracking) render without the shell */
function StandaloneRoute({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<PageLoader />}>
      {children}
    </Suspense>
  );
}

function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('te-theme');
        if (saved) return saved;
      } catch { /* storage blocked */ }
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem('te-theme', theme); } catch { /* storage blocked */ }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <ErrorBoundary>
      <Router>
        <ScrollToTop />
        <PageTracker />
        <Routes>
          <Route path="/checkout" element={<StandaloneRoute><CheckoutPage /></StandaloneRoute>} />
          <Route path="/order/:orderId" element={<StandaloneRoute><OrderTrackingPage /></StandaloneRoute>} />
          <Route path="*" element={<AppShell theme={theme} toggleTheme={toggleTheme} />} />
        </Routes>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
