import { Component, lazy, Suspense, useCallback, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Preloader from './components/layout/Preloader';
import ScrollProgress from './components/layout/ScrollProgress';
import WhatsAppFloat from './components/layout/WhatsAppFloat';
import PageTransition from './components/layout/PageTransition';
import PageLoader from './components/ui/PageLoader';
import { ScrollTrigger } from './utils/gsapSetup';

import Home from './pages/Home';
const About = lazy(() => import('./pages/About'));
const Products = lazy(() => import('./pages/Products'));
const Plantation = lazy(() => import('./pages/Plantation'));
const QualityExport = lazy(() => import('./pages/QualityExport'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '', stack: '' };
  }
  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      message: error?.message || 'Unexpected render error',
      stack: error?.stack || '',
    };
  }
  componentDidCatch(error, info) {
    console.error('App ErrorBoundary caught:', error, info);
    this.setState({ stack: `${error?.stack || ''}\n${info?.componentStack || ''}` });
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '6rem 2rem', textAlign: 'center', color: 'var(--ink)' }}>
          <h2>Something went wrong</h2>
          <p style={{ marginTop: '0.5rem' }}>{this.state.message}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            style={{
              marginTop: '1rem',
              padding: '0.6rem 1.4rem',
              borderRadius: '999px',
              background: 'var(--forest)',
              color: 'var(--on-forest)',
            }}
          >
            Reload Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

function scrollToTopInstant() {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

function ScrollToTop() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    scrollToTopInstant();
    const id = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
    return () => clearTimeout(id);
  }, [pathname, search]);
  return null;
}

function RouteView({ children }) {
  return (
    <PageTransition>
      <Suspense fallback={<PageLoader />}>{children}</Suspense>
    </PageTransition>
  );
}

export default function App() {
  const location = useLocation();

  const handleExitComplete = useCallback(() => {
    scrollToTopInstant();
  }, []);

  return (
    <ErrorBoundary>
      <Preloader />
      <ScrollProgress />
      <ScrollToTop />
      <Navbar />

      <main id="main-content">
        <AnimatePresence mode="wait" onExitComplete={handleExitComplete}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<RouteView><Home /></RouteView>} />
            <Route path="/about" element={<RouteView><About /></RouteView>} />
            <Route path="/products" element={<RouteView><Products /></RouteView>} />
            <Route path="/plantation" element={<RouteView><Plantation /></RouteView>} />
            <Route path="/quality-export" element={<RouteView><QualityExport /></RouteView>} />
            <Route path="/gallery" element={<RouteView><Gallery /></RouteView>} />
            <Route path="/contact" element={<RouteView><Contact /></RouteView>} />
            <Route path="*" element={<RouteView><NotFound /></RouteView>} />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />
      <WhatsAppFloat />
    </ErrorBoundary>
  );
}
