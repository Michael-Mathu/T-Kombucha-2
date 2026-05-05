import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MagneticNav from './components/MagneticNav';
import HeroLiquidCanvas from './components/HeroLiquidCanvas';
import FlavorCarousel from './components/FlavorCarousel';
import LivingBrew from './components/LivingBrew';
import BatchTracker from './components/BatchTracker';
import BrewersManifesto from './components/BrewersManifesto';
import TeamSection from './components/TeamSection';
import Wholesale from './components/Wholesale';
import CartDrawerSmooth from './components/CartDrawerSmooth';
import Footer from './components/Footer';
import EventCalendarPage from './components/EventCalendarPage';
import EffervescenceCanvas from './components/EffervescenceCanvas';
import AboutPage from './components/AboutPage';
import PartnershipPage from './components/PartnershipPage';

function App() {
  return (
    <Router>
      <div className="app-shell">
        <EffervescenceCanvas />
        <MagneticNav />
        <main>
          <Routes>
            <Route path="/" element={
              <>
                <HeroLiquidCanvas />
                <section className="reveal-section">
                  <FlavorCarousel />
                </section>
                <section className="reveal-section">
                  <BatchTracker />
                </section>
                <section className="reveal-section">
                  <LivingBrew />
                </section>
                <section className="reveal-section">
                  <Wholesale />
                </section>
              </>
            } />
            <Route path="/events" element={<EventCalendarPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/partnership" element={<PartnershipPage />} />
          </Routes>
        </main>
        <Footer />
        <CartDrawerSmooth />
      </div>
    </Router>
  );
}

export default App;
