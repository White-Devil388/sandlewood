import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useReducedMotion } from '../animations/useReducedMotion';
import TornEdge from '../ui/TornEdge';
import styles from './Preloader.module.css';

export default function Preloader() {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !sessionStorage.getItem('sk_preloader_seen');
  });

  useEffect(() => {
    if (reduced) {
      setVisible(false);
      return undefined;
    }
    if (!visible) return undefined;

    sessionStorage.setItem('sk_preloader_seen', '1');
    const timer = setTimeout(() => setVisible(false), 1500);
    return () => clearTimeout(timer);
  }, [reduced, visible]);

  if (reduced) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className={styles.overlay}
          initial={{ y: 0 }}
          exit={{ y: '-105%' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <svg width="76" height="76" viewBox="0 0 64 64" fill="none">
            <motion.rect
              x="3"
              y="3"
              width="58"
              height="58"
              rx="14"
              stroke="#6E231D"
              strokeWidth="1.6"
              initial={{ pathLength: 0, opacity: 0.4 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.85, ease: 'easeInOut' }}
            />
            <motion.path
              d="M32 12C25 18 21 25 21 32C21 38.5 25.5 43.5 32 45.5C38.5 43.5 43 38.5 43 32C43 25 39 18 32 12Z"
              stroke="#6E231D"
              strokeWidth="1.9"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.9, ease: 'easeInOut' }}
            />
            <motion.path
              d="M32 17V50M32 29L25.5 23.5M32 35.5L38.5 30"
              stroke="#C98A63"
              strokeWidth="1.7"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, delay: 0.15, ease: 'easeInOut' }}
            />
          </svg>
          <motion.div
            className={styles.wordmark}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.25 }}
          >
            SK GLOBAL EXPORTS
          </motion.div>
          <motion.div
            className={styles.sub}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.4 }}
          >
            from india to the world
          </motion.div>
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
            <TornEdge position="bottom" color="var(--forest)" variant={0} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
