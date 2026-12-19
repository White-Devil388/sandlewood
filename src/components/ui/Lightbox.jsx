import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import SafeImage from './SafeImage';
import { useLockBody } from '../../hooks/useLockBody';
import { useReducedMotion } from '../animations/useReducedMotion';
import styles from './Lightbox.module.css';

export default function Lightbox({ items, index, onClose, onChange }) {
  const reduced = useReducedMotion();
  const activeItem = index !== null && index >= 0 ? items[index] : null;
  useLockBody(Boolean(activeItem));

  useEffect(() => {
    if (!activeItem) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChange((index + 1) % items.length);
      if (e.key === 'ArrowLeft') onChange((index - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeItem, index, items.length, onClose, onChange]);

  return (
    <AnimatePresence>
      {activeItem && (
        <motion.div
          className={styles.backdrop}
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? undefined : { opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
        >
          <div className={styles.topBar}>
            <span>
              {index + 1} / {items.length} · {activeItem.category}
            </span>
            <button
              type="button"
              className={styles.iconBtn}
              onClick={onClose}
              aria-label="Close lightbox"
            >
              <X size={20} />
            </button>
          </div>

          <div className={styles.stage}>
            <button
              type="button"
              className={`${styles.iconBtn} ${styles.navBtn}`}
              onClick={() => onChange((index - 1 + items.length) % items.length)}
              aria-label="Previous image"
            >
              <ChevronLeft size={22} />
            </button>

            <figure className={styles.figure}>
              <SafeImage
                src={activeItem.image}
                alt={activeItem.title}
                label={activeItem.title}
                className={styles.image}
                loading="eager"
              />
              <figcaption className={styles.caption}>
                <div className={styles.captionTitle}>{activeItem.title}</div>
                <p className={styles.captionText}>{activeItem.caption}</p>
              </figcaption>
            </figure>

            <button
              type="button"
              className={`${styles.iconBtn} ${styles.navBtn}`}
              onClick={() => onChange((index + 1) % items.length)}
              aria-label="Next image"
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
