import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { AnimatePresence, motion } from 'framer-motion';
import SafeImage from '../components/ui/SafeImage';
import PageHero from '../components/sections/PageHero';
import Button from '../components/ui/Button';
import { galleryCategories, galleryItems } from '../data/gallery';
import { useReducedMotion } from '../components/animations/useReducedMotion';
import { useInfiniteScroll } from '../hooks/useInfiniteScroll';

const Lightbox = lazy(() => import('../components/ui/Lightbox'));
const WhatsAppCTA = lazy(() => import('../components/sections/WhatsAppCTA'));

export default function Gallery() {
  const reduced = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const triggerRef = useRef(null);

  const filteredItems = useMemo(() => {
    return activeCategory === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const { visibleItems, hasMore, loadMore, reset, sentinelRef } = useInfiniteScroll(
    filteredItems,
    6
  );

  useEffect(() => {
    reset();
  }, [activeCategory, reset]);

  const handleCategorySelect = useCallback((cat) => {
    setActiveCategory(cat);
    setLightboxIndex(null);
  }, []);

  const handleOpenLightbox = useCallback((idx, el) => {
    triggerRef.current = el || null;
    setLightboxIndex(idx);
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightboxIndex(null);
    setTimeout(() => {
      triggerRef.current?.focus?.();
    }, 30);
  }, []);

  return (
    <>
      <Helmet>
        <title>Gallery | SK GLOBAL EXPORTS</title>
        <meta
          name="description"
          content="Explore photographs of Indian Red & White Sandalwood logs, powders, chips, essential oil distillation, Agarwood Oud, and Kolhapur plantation estates."
        />
      </Helmet>

      <PageHero
        eyebrow="Visual Archive"
        title="product & estate gallery"
        subtitle="Browse our Sandalwood, Essential Oil, Agarwood / Oud, and Plantation photography. Scroll to load more or click any image to inspect in full screen."
        image="/images/distillation.jpg"
        alt="Essential oil distillation and sandalwood gallery"
        variant={1}
      />

      <section className="section">
        <div className="container">
          <div
            role="tablist"
            aria-label="Gallery categories"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '0.5rem',
              marginBottom: '2.25rem',
            }}
          >
            {galleryCategories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleCategorySelect(cat)}
                  style={{
                    minHeight: '40px',
                    padding: '0.44rem 1.05rem',
                    borderRadius: 'var(--radius-pill)',
                    fontSize: '0.84rem',
                    fontWeight: 600,
                    background: active ? 'var(--forest)' : 'var(--leaf)',
                    color: active ? 'var(--on-forest)' : 'var(--forest-ink)',
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <motion.div layout={!reduced} className="grid-3">
            <AnimatePresence mode="popLayout">
              {visibleItems.map((item, idx) => (
                <motion.button
                  key={item.id}
                  layout={!reduced}
                  type="button"
                  initial={reduced ? false : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduced ? undefined : { opacity: 0, scale: 0.96 }}
                  whileHover={reduced ? undefined : { y: -4, scale: 1.015 }}
                  whileTap={reduced ? undefined : { scale: 0.985 }}
                  transition={{ duration: 0.28 }}
                  onClick={(e) => handleOpenLightbox(idx, e.currentTarget)}
                  aria-label={`Open ${item.title} in lightbox`}
                  style={{
                    position: 'relative',
                    aspectRatio: '4 / 3',
                    borderRadius: 'var(--radius-card)',
                    overflow: 'hidden',
                    border: '1px solid var(--leaf-border)',
                    background: 'var(--paper)',
                    boxShadow: 'var(--card-shadow)',
                    textAlign: 'left',
                    padding: 0,
                  }}
                >
                  <SafeImage
                    src={item.image}
                    alt={item.title}
                    label={item.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 'auto 0 0 0',
                      padding: '2rem 1rem 0.9rem',
                      background:
                        'linear-gradient(180deg, transparent 0%, rgba(58, 18, 14, 0.88) 100%)',
                    }}
                  >
                    <div
                      style={{
                        fontSize: '0.7rem',
                        color: 'var(--leaf)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                      }}
                    >
                      {item.category}
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.18rem',
                        color: 'var(--on-forest)',
                      }}
                    >
                      {item.title}
                    </div>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Infinite Scroll Sentinel + Fallback Load More */}
          <div
            ref={sentinelRef}
            style={{
              marginTop: '2.25rem',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.75rem',
            }}
          >
            <span style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
              Showing {visibleItems.length} of {filteredItems.length} photos
            </span>
            {hasMore && (
              <Button variant="leaf" onClick={loadMore}>
                load more photos
              </Button>
            )}
          </div>
        </div>
      </section>

      <Suspense fallback={null}>
        <WhatsAppCTA />
        <Lightbox
          items={visibleItems}
          index={lightboxIndex}
          onClose={handleCloseLightbox}
          onChange={setLightboxIndex}
        />
      </Suspense>
    </>
  );
}
