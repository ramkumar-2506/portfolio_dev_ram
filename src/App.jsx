import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { ThemeProvider } from './context/ThemeContext';
import ErrorBoundary from './components/common/ErrorBoundary';

// Lazy load pages for code splitting and optimized first-contentful-paint
const Home = lazy(() => import('./pages/Home'));
const NotFound = lazy(() => import('./pages/NotFound'));

// Premium loading spinner fallback for lazy-loaded pages
const LoadingSpinner = () => (
  <div className="min-h-screen w-full flex items-center justify-center bg-slate-950">
    <div className="relative w-16 h-16 flex items-center justify-center">
      {/* Outer spinning ring */}
      <div className="absolute inset-0 border-4 border-teal-500/10 rounded-full" />
      <div className="absolute inset-0 border-4 border-t-teal-500 border-r-cyan-400 rounded-full animate-spin" />
      
      {/* Inner glowing core */}
      <div className="w-5 h-5 bg-gradient-to-r from-teal-500 to-cyan-400 rounded-full animate-pulse blur-xs" />
    </div>
  </div>
);

function App() {
  return (
    <ErrorBoundary>
      <HelmetProvider>
        <ThemeProvider>
          <Router>
            <Suspense fallback={<LoadingSpinner />}>
              <Routes>
                {/* Developer Portfolio Homepage */}
                <Route path="/" element={<Home />} />
                
                {/* Graceful 404 Fallback routing */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </Router>
        </ThemeProvider>
      </HelmetProvider>
    </ErrorBoundary>
  );
}

export default App;
