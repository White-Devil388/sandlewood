import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useReducedMotion } from '../animations/useReducedMotion';

export default function ScrollProgress() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 28, restDelta: 0.001 });
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 460);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {!reduced && (
        <motion.div
          aria-hidden="true"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            height: '3px',
            background: 'linear-gradient(90deg, var(--forest), var(--leaf))',
            transformOrigin: '0%',
            scaleX,
            zIndex: 'var(--z-progress)',
            pointerEvents: 'none',
          }}
        />
      )}

      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })}
          aria-label="Back to top"
          style={{
            position: 'fixed',
            bottom: '5.5rem',
            right: '1.35rem',
            zIndex: 'var(--z-sticky)',
            width: '44px',
            height: '44px',
            borderRadius: '50%',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'var(--paper)',
            border: '1px solid var(--leaf-border)',
            color: 'var(--forest)',
            boxShadow: 'var(--card-shadow)',
          }}
        >
          <ArrowUp size={18} />
        </button>
      )}
    </>
  );
}
