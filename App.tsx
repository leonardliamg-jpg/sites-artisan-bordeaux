
import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Pricing from './pages/Pricing';
import Examples from './pages/Examples';
import ExampleDetail from './pages/ExampleDetail';
import FAQ from './pages/FAQ';
import Contact from './pages/Contact';
import Legal from './pages/Legal';
import Confirmation from './pages/Confirmation';
import { ROUTES } from './constants';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path={ROUTES.HOME} element={<Home />} />
        <Route path={ROUTES.PRICING} element={<Pricing />} />
        <Route path={ROUTES.EXAMPLES} element={<Examples />} />
        <Route path={ROUTES.EXAMPLE_DETAIL} element={<ExampleDetail />} />
        <Route path={ROUTES.FAQ} element={<FAQ />} />
        <Route path={ROUTES.CONTACT} element={<Contact />} />
        <Route path={ROUTES.LEGAL} element={<Legal />} />
        <Route path={ROUTES.CONFIRMATION} element={<Confirmation />} />
        {/* Fallback to Home */}
        <Route path="*" element={<Home />} />
      </Routes>
    </>
  );
};

export default App;
