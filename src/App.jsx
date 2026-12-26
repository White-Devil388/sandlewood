import { Component, useCallback, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Preloader from './components/layout/Preloader';
import ScrollProgress from './components/layout/ScrollProgress';
import WhatsAppFloat from './components/layout/WhatsAppFloat';
import AppRoutes from './routes/AppRoutes';
import { ScrollTrigger } from './utils/gsapSetup';

const CHUNK_RELOAD_KEY = 'sk-chunk-reload-attempted';

function isChunkLoadError(error) {
  const msg = String(error?.message || error || '');
  return (
    msg.includes('Failed to fetch dynamically imported module') ||
    msg.includes('Importing a module script failed') ||
    msg.includes('Loading chunk')
  );
}

function tryChunkReload() {
  try {
    if (sessionStorage.getItem(CHUNK_RELOAD_KEY)) return false;
    sessionStorage.setItem(CHUNK_RELOAD_KEY, '1');
    window.location.reload();
    return true;
  } catch {
    return false;
  }
}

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
    if (isChunkLoadError(error) && tryChunkReload()) {
      return;
    }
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

export default function App() {
  const handleExitComplete = useCallback(() => {
    scrollToTopInstant();
  }, []);

  useEffect(() => {
    try {
      sessionStorage.removeItem(CHUNK_RELOAD_KEY);
    } catch {
      // Ignore storage errors.
    }

    const onPreloadError = (event) => {
      if (tryChunkReload()) {
        event.preventDefault();
      }
    };

    window.addEventListener('vite:preloadError', onPreloadError);
    return () => window.removeEventListener('vite:preloadError', onPreloadError);
  }, []);

  return (
    <ErrorBoundary>
      <Preloader />
      <ScrollProgress />
      <ScrollToTop />
      <Navbar />

      <main id="main-content">
        <AppRoutes onExitComplete={handleExitComplete} />
      </main>

      <Footer />
      <WhatsAppFloat />
    </ErrorBoundary>
  );
}
