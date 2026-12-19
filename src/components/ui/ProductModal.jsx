import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import SafeImage from './SafeImage';
import Button from './Button';
import WhatsAppButton from './WhatsAppButton';
import TornEdge from './TornEdge';
import { useLockBody } from '../../hooks/useLockBody';
import { buildProductWhatsAppMessage } from '../../utils/whatsapp';
import { useReducedMotion } from '../animations/useReducedMotion';
import styles from './ProductModal.module.css';

export default function ProductModal({ product, onClose }) {
  const reduced = useReducedMotion();
  const closeBtnRef = useRef(null);
  const [activeImage, setActiveImage] = useState(null);

  useLockBody(Boolean(product));

  useEffect(() => {
    if (product) {
      setActiveImage(product.image);
      setTimeout(() => closeBtnRef.current?.focus(), 40);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  const images =
    product?.gallery && product.gallery.length > 0
      ? product.gallery
      : product
        ? [product.image]
        : [];

  return (
    <AnimatePresence>
      {product && (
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
          aria-labelledby="product-modal-title"
        >
          <motion.div
            className={styles.modal}
            initial={reduced ? false : { opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? undefined : { opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          >
            <div style={{ background: 'var(--forest)', paddingTop: '0.35rem' }}>
              <TornEdge position="bottom" color="var(--paper)" variant={1} />
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              className={styles.closeBtn}
              onClick={onClose}
              aria-label="Close product details"
            >
              <X size={20} />
            </button>

            <div className={styles.grid}>
              <div className={styles.mediaCol}>
                <div className={styles.mainImageWrap}>
                  <SafeImage
                    src={activeImage || product.image}
                    alt={`${product.name} detail view`}
                    label={product.name}
                    className={styles.mainImage}
                    loading="eager"
                  />
                </div>
                {images.length > 1 && (
                  <div className={styles.thumbs}>
                    {images.map((img, i) => (
                      <button
                        key={`${img}-${i}`}
                        type="button"
                        onClick={() => setActiveImage(img)}
                        className={`${styles.thumbBtn} ${
                          (activeImage || product.image) === img ? styles.thumbActive : ''
                        }`}
                        aria-label={`View image ${i + 1} of ${product.name}`}
                      >
                        <SafeImage src={img} alt="" className={styles.mainImage} />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className={styles.infoCol}>
                <span className="eyebrow">{product.categoryLabel}</span>
                <h2 id="product-modal-title" className={styles.title}>
                  {product.name}
                </h2>
                {product.botanicalName && (
                  <p className={styles.botanical}>Botanical Name: {product.botanicalName}</p>
                )}

                <p>{product.description || product.shortDescription}</p>

                <div className={styles.specList}>
                  {product.grade && (
                    <div className={styles.specItem}>
                      <span className={styles.specLabel}>Grade / Spec:</span>
                      <span>{product.grade}</span>
                    </div>
                  )}
                  {product.packaging && product.packaging.length > 0 && (
                    <div className={styles.specItem}>
                      <span className={styles.specLabel}>Packaging Options:</span>
                      <span>{product.packaging.join(', ')}</span>
                    </div>
                  )}
                  {product.moq && (
                    <div className={styles.specItem}>
                      <span className={styles.specLabel}>MOQ:</span>
                      <span>{product.moq}</span>
                    </div>
                  )}
                  <div className={styles.specItem}>
                    <span className={styles.specLabel}>Pricing:</span>
                    <span
                      style={{
                        display: 'inline-block',
                        padding: '0.22rem 0.75rem',
                        borderRadius: '999px',
                        background: 'var(--forest)',
                        color: 'var(--on-forest)',
                        fontSize: '0.8rem',
                        fontWeight: 600,
                      }}
                    >
                      {product.priceLabel || 'Price on Request'}
                    </span>
                  </div>
                </div>

                {product.applications && product.applications.length > 0 && (
                  <div>
                    <span className={styles.specLabel} style={{ fontSize: '0.88rem' }}>
                      Applications:
                    </span>
                    <div className={styles.tags}>
                      {product.applications.map((app) => (
                        <span key={app} className={styles.tag}>
                          {app}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {product.availabilityNote && (
                  <p className={styles.note}>{product.availabilityNote}</p>
                )}

                <div className={styles.ctaRow}>
                  <WhatsAppButton
                    productName={product.name}
                    label="enquire on whatsapp"
                    message={buildProductWhatsAppMessage(product.name)}
                  />
                  <Button
                    variant="leaf"
                    to="/contact"
                    state={{ preselectedProduct: product.name }}
                    onClick={onClose}
                  >
                    <span>export enquiry form</span>
                    <ArrowRight size={16} className="arrowIcon" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
