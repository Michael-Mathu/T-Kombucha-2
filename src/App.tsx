import React, { Suspense, useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MagneticNav from './components/MagneticNav';
import HeroLiquidCanvas from './components/HeroLiquidCanvas';
import FlavorCarousel from './components/FlavorCarousel';
import FulfillmentInfo from './components/FulfillmentInfo';
import LivingBrew from './components/LivingBrew';
import TeamSection from './components/TeamSection';
import ConnectionGrid from './components/ConnectionGrid';
import CartDrawerSmooth from './components/CartDrawerSmooth';
import Footer from './components/Footer';
import EffervescenceCanvas from './components/EffervescenceCanvas';
import { ErrorBoundary } from './components/ErrorBoundary';
import ScrollToTop from './components/ScrollToTop';

/* Lazy-loaded sub-pages — only fetched when the route is visited */
const EventCalendarPage = React.lazy(() => import('./components/EventCalendarPage'));
const AboutPage = React.lazy(() => import('./components/AboutPage'));
const PartnershipPage = React.lazy(() => import('./components/PartnershipPage'));
const Wholesale = React.lazy(() => import('./components/Wholesale'));
const PrivacyPage = React.lazy(() => import('./components/PrivacyPage'));
const TermsPage = React.lazy(() => import('./components/TermsPage'));
const FlavorDetailPage = React.lazy(() => import('./components/FlavorDetailPage'));
const NotFoundPage = React.lazy(() => import('./components/NotFoundPage'));

function PageLoader() {
  return (
    <div style={{ padding: '6rem 2rem', textAlign: 'center', opacity: 0.4 }}>
      Loading…
    </div>
  );
}

function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('te-theme') || 'light';
    }
    return 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('te-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };
  return (
    <ErrorBoundary>
      <Router>
        <ScrollToTop />
        <div className="app-shell">
          <EffervescenceCanvas />
                    <MagneticNav theme={theme} toggleTheme={toggleTheme} />
          <main>
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={
                  <>
                    <HeroLiquidCanvas />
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
                      <TeamSection />
                    </section>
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
      </Router>
    </ErrorBoundary>
  );
}

export default App;
