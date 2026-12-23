import { memo, useCallback, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import SafeImage from './SafeImage';
import Button from './Button';
import SpotlightCard from '../reactbits/SpotlightCard';
import { buildProductWhatsAppMessage, buildWhatsAppLink, hasConfiguredWhatsApp } from '../../utils/whatsapp';
import { useReducedMotion } from '../animations/useReducedMotion';
import styles from './ProductCard.module.css';

function ProductCard({
  product,
  onViewDetails,
  showWhatsAppLink = false,
  index = 0,
}) {
  const reduced = useReducedMotion();
  const navigate = useNavigate();

  const packagingSummary = useMemo(() => {
    return product.packaging && product.packaging.length > 0
      ? product.packaging.slice(0, 2).join(' · ')
      : null;
  }, [product.packaging]);

  const waConfigured = useMemo(() => hasConfiguredWhatsApp(), []);
  const waHref = useMemo(
    () => (waConfigured ? buildWhatsAppLink(buildProductWhatsAppMessage(product.name)) : null),
    [waConfigured, product.name]
  );

  const handleDetailsClick = useCallback(
    (e) => {
      onViewDetails(product, e.currentTarget);
    },
    [onViewDetails, product]
  );

  const handleWhatsAppNavigate = useCallback(() => {
    navigate('/contact', {
      state: { preselectedProduct: product.name, whatsappPlaceholder: true },
    });
  }, [navigate, product.name]);

  return (
    <motion.article
      layout={!reduced}
      initial={reduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      exit={reduced ? undefined : { opacity: 0, scale: 0.96 }}
      whileHover={reduced ? undefined : { y: -5 }}
      whileTap={reduced ? undefined : { scale: 0.99 }}
      transition={{
        duration: 0.36,
        delay: reduced ? 0 : Math.min(index * 0.05, 0.25),
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ height: '100%' }}
    >
      <SpotlightCard className={styles.card}>
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <div className={styles.mediaWrap}>
            <SafeImage
              src={product.image}
              alt={`${product.name} — SK GLOBAL EXPORTS`}
              label={product.name}
              className={styles.image}
            />
            {product.badge && <span className={styles.badge}>{product.badge}</span>}
          </div>

          <div className={styles.body}>
            <span className={styles.category}>{product.categoryLabel}</span>
            <h3 className={styles.title}>{product.name}</h3>
            <p className={styles.desc}>{product.shortDescription}</p>
            {packagingSummary && (
              <p className={styles.packText}>Packaging: {packagingSummary}</p>
            )}

            <div className={styles.footerRow}>
              <Button
                variant="outline-sm"
                onClick={handleDetailsClick}
                aria-label={`More details for ${product.name}`}
              >
                <span>more details</span>
                <ArrowRight size={14} className="arrowIcon" aria-hidden="true" />
              </Button>
              <span className={styles.pricePill}>{product.priceLabel || 'Price on Request'}</span>
            </div>

            {showWhatsAppLink && (
              waConfigured && waHref ? (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.waLink}
                >
                  <MessageCircle size={14} aria-hidden="true" />
                  <span>enquire on whatsapp</span>
                </a>
              ) : (
                <button
                  type="button"
                  className={styles.waLink}
                  onClick={handleWhatsAppNavigate}
                >
                  <MessageCircle size={14} aria-hidden="true" />
                  <span>enquire on whatsapp</span>
                </button>
              )
            )}
          </div>
        </div>
      </SpotlightCard>
    </motion.article>
  );
}

export default memo(ProductCard);
