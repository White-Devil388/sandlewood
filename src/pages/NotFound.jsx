import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Button from '../components/ui/Button';
import { useReducedMotion } from '../components/animations/useReducedMotion';

export default function NotFound() {
  const reduced = useReducedMotion();

  return (
    <>
      <Helmet>
        <title>Page Not Found | SK GLOBAL EXPORTS</title>
      </Helmet>

      <section
        className="section"
        style={{
          minHeight: '72vh',
          display: 'flex',
          alignItems: 'center',
          paddingTop: 'calc(var(--nav-height) + 2rem)',
        }}
      >
        <div className="container" style={{ textAlign: 'center', maxWidth: '600px' }}>
          <motion.div
            initial={reduced ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
          >
            <span className="eyebrow">404 · Page Not Found</span>
            <h1 style={{ marginTop: '0.5rem', marginBottom: '0.85rem', textTransform: 'lowercase' }}>
              destination unavailable
            </h1>
            <p style={{ marginBottom: '1.75rem' }}>
              The page you requested could not be found. Return to the SK GLOBAL EXPORTS home page
              or browse our Sandalwood &amp; Agarwood product catalog.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.8rem' }}>
              <Button variant="primary" to="/">
                <span>back to home</span>
                <ArrowRight size={16} className="arrowIcon" aria-hidden="true" />
              </Button>
              <Button variant="leaf" to="/products">
                <span>explore products</span>
                <ArrowRight size={16} className="arrowIcon" aria-hidden="true" />
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
