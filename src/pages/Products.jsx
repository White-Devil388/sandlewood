import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useSearchParams, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Search } from 'lucide-react';
import PageHero from '../components/sections/PageHero';
import ProductCard from '../components/ui/ProductCard';
import Button from '../components/ui/Button';
import { products } from '../data/products';
import { mainCategories, subFilters } from '../data/categories';
import { useReducedMotion } from '../components/animations/useReducedMotion';
import { usePagination } from '../hooks/usePagination';
import { useInfiniteScroll } from '../hooks/useInfiniteScroll';
import { useDebounce } from '../hooks/useDebounce';
import { useLocalStorage } from '../hooks/useLocalStorage';

const ProductModal = lazy(() => import('../components/ui/ProductModal'));
const WhatsAppCTA = lazy(() => import('../components/sections/WhatsAppCTA'));

const DIVISION_LABELS = {
  'red-sandalwood': 'Red Sandalwood (Pterocarpus santalinus)',
  'white-sandalwood': 'White Sandalwood (Santalum album)',
  oud: 'Agarwood / Oud (Aquilaria malaccensis)',
};

export default function Products() {
  const reduced = useReducedMotion();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'all';
  const initialDiv = searchParams.get('division') || 'all';
  const [category, setCategory] = useState(initialCat);
  const [division, setDivision] = useState(initialDiv);
  const [subType, setSubType] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedQuery = useDebounce(searchQuery, 220);

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [viewMode, setViewMode] = useLocalStorage('sk-products-view-mode', 'pagination');
  const triggerRef = useRef(null);
  const catalogTopRef = useRef(null);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    const paramDiv = searchParams.get('division');
    if (paramDiv) {
      setDivision(paramDiv);
      setCategory('all');
      setSubType('all');
    } else if (paramCat && mainCategories.some((c) => c.id === paramCat)) {
      setCategory(paramCat);
      setDivision('all');
      setSubType('all');
    } else {
      setCategory('all');
      setDivision('all');
    }
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    return products.filter((item) => {
      const matchCategory = category === 'all' || item.category === category;
      const matchDivision = division === 'all' || item.division === division;
      const matchType = subType === 'all' || item.type === subType;
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        (item.botanicalName && item.botanicalName.toLowerCase().includes(q)) ||
        item.shortDescription.toLowerCase().includes(q);
      return matchCategory && matchDivision && matchType && matchSearch;
    });
  }, [category, division, subType, debouncedQuery]);

  const {
    currentPage,
    totalPages,
    paginatedItems,
    goToPage,
    nextPage,
    prevPage,
    resetPage,
  } = usePagination(filteredProducts, 6);

  const {
    visibleItems: infiniteItems,
    hasMore: hasMoreInfinite,
    loadMore: loadMoreInfinite,
    reset: resetInfinite,
    sentinelRef,
  } = useInfiniteScroll(filteredProducts, 6);

  const displayedProducts = viewMode === 'infinite' ? infiniteItems : paginatedItems;

  const pageNumbers = useMemo(
    () => Array.from({ length: totalPages }, (_, i) => i + 1),
    [totalPages]
  );

  useEffect(() => {
    resetPage();
    resetInfinite();
  }, [category, division, subType, debouncedQuery, resetPage, resetInfinite]);

  const handleCategoryChange = useCallback(
    (catId) => {
      setCategory(catId);
      setDivision('all');
      if (catId === 'all') {
        setSearchParams({});
      } else {
        setSearchParams({ category: catId });
      }
    },
    [setSearchParams]
  );

  const handleSubTypeChange = useCallback((typeId) => {
    setSubType(typeId);
  }, []);

  const resetFilters = useCallback(() => {
    setCategory('all');
    setDivision('all');
    setSubType('all');
    setSearchQuery('');
    setSearchParams({});
    resetPage();
  }, [resetPage, setSearchParams]);

  const handleViewDetails = useCallback((product, triggerEl) => {
    triggerRef.current = triggerEl || null;
    setSelectedProduct(product);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProduct(null);
    setTimeout(() => {
      triggerRef.current?.focus?.();
    }, 30);
  }, []);

  const handleSearchChange = useCallback((e) => {
    setSearchQuery(e.target.value);
  }, []);

  const handlePageSelect = useCallback(
    (page) => {
      goToPage(page);
      catalogTopRef.current?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    },
    [goToPage, reduced]
  );

  const handlePrevPage = useCallback(() => {
    prevPage();
    catalogTopRef.current?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  }, [prevPage, reduced]);

  const handleNextPage = useCallback(() => {
    nextPage();
    catalogTopRef.current?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  }, [nextPage, reduced]);

  const handleViewModeChange = useCallback(
    (mode) => {
      setViewMode(mode);
      resetPage();
      resetInfinite();
    },
    [setViewMode, resetPage, resetInfinite]
  );

  return (
    <>
      <Helmet>
        <title>Our Products | SK GLOBAL EXPORTS</title>
        <meta
          name="description"
          content="Browse Red Sandalwood, White Sandalwood, Essential Oils, and Agarwood Oud products from SK GLOBAL EXPORTS. Price on Request for B2B buyers."
        />
      </Helmet>

      <PageHero
        eyebrow="Export Catalog"
        title="our products"
        subtitle="Red Sandalwood, White Sandalwood, steam-distilled Essential Oils, and Agarwood / Oud offerings. All items are offered on Price on Request for B2B buyers."
        image="/images/red-sandalwood-logs.jpg"
        alt="Red Sandalwood heartwood logs"
        variant={1}
      />

      <section ref={catalogTopRef} className="section">
        <div className="container">
          {/* Search + Category Controls */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
              marginBottom: '1rem',
            }}
          >
            <div
              role="tablist"
              aria-label="Product divisions"
              style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}
            >
              {mainCategories.map((cat) => {
                const active = division === 'all' && category === cat.id;
                return (
                  <button
                    key={cat.id}
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleCategoryChange(cat.id)}
                    style={{
                      minHeight: '42px',
                      padding: '0.48rem 1.2rem',
                      borderRadius: 'var(--radius-pill)',
                      fontWeight: 600,
                      fontSize: '0.88rem',
                      background: active ? 'var(--forest)' : 'var(--leaf)',
                      color: active ? 'var(--on-forest)' : 'var(--forest-ink)',
                    }}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div style={{ position: 'relative', minWidth: 0, width: '100%', flex: '1 1 260px', maxWidth: '340px' }}>
              <Search
                size={16}
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: '0.9rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--ink-muted)',
                  pointerEvents: 'none',
                }}
              />
              <label htmlFor="product-search" className="sr-only">
                Search products
              </label>
              <input
                id="product-search"
                type="search"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Search logs, oil, oud, botanical name..."
                style={{
                  width: '100%',
                  minHeight: '42px',
                  padding: '0.48rem 1rem 0.48rem 2.4rem',
                  borderRadius: 'var(--radius-pill)',
                  border: '1px solid var(--leaf-border)',
                  background: 'var(--paper)',
                  color: 'var(--ink)',
                  fontSize: '0.88rem',
                  fontFamily: 'inherit',
                }}
              />
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
              marginBottom: '2rem',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
              {subFilters.map((sub) => {
                const active = subType === sub.id;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => handleSubTypeChange(sub.id)}
                    style={{
                      minHeight: '36px',
                      padding: '0.32rem 0.9rem',
                      borderRadius: 'var(--radius-pill)',
                      fontSize: '0.82rem',
                      fontWeight: 500,
                      background: active ? 'var(--forest)' : 'var(--paper)',
                      color: active ? 'var(--on-forest)' : 'var(--ink-muted)',
                      border: active ? '1px solid var(--forest)' : '1px solid var(--leaf-border)',
                    }}
                  >
                    {sub.label}
                  </button>
                );
              })}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem' }}>
              <div
                role="group"
                aria-label="Product list mode"
                style={{
                  display: 'inline-flex',
                  padding: '3px',
                  borderRadius: 'var(--radius-pill)',
                  background: 'var(--paper)',
                  border: '1px solid var(--leaf-border)',
                  gap: '2px',
                }}
              >
                <button
                  type="button"
                  onClick={() => handleViewModeChange('pagination')}
                  aria-pressed={viewMode === 'pagination'}
                  style={modeBtnStyle(viewMode === 'pagination')}
                >
                  Pages
                </button>
                <button
                  type="button"
                  onClick={() => handleViewModeChange('infinite')}
                  aria-pressed={viewMode === 'infinite'}
                  style={modeBtnStyle(viewMode === 'infinite')}
                >
                  Scroll
                </button>
              </div>

              <span style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                {division !== 'all' && DIVISION_LABELS[division] ? (
                  <>
                    <strong style={{ color: 'var(--forest)' }}>
                      {DIVISION_LABELS[division]}
                    </strong>{' '}
                    ·{' '}
                  </>
                ) : null}
                Showing {displayedProducts.length} of {filteredProducts.length} items
              </span>
            </div>
          </div>

          {displayedProducts.length > 0 ? (
            <>
              <motion.div layout={!reduced} className="grid-3">
                <AnimatePresence mode="popLayout">
                  {displayedProducts.map((product, idx) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      index={idx}
                      onViewDetails={handleViewDetails}
                      showWhatsAppLink
                    />
                  ))}
                </AnimatePresence>
              </motion.div>

              {viewMode === 'pagination' && totalPages > 1 && (
                <nav
                  aria-label="Product pagination"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    marginTop: '2.5rem',
                    flexWrap: 'wrap',
                  }}
                >
                  <button
                    type="button"
                    onClick={handlePrevPage}
                    disabled={currentPage === 1}
                    aria-label="Previous page"
                    style={pageBtnStyle(false, currentPage === 1)}
                  >
                    <ChevronLeft size={16} />
                    <span>prev</span>
                  </button>

                  {pageNumbers.map((page) => (
                    <button
                      key={page}
                      type="button"
                      onClick={() => handlePageSelect(page)}
                      aria-current={currentPage === page ? 'page' : undefined}
                      style={pageBtnStyle(currentPage === page, false)}
                    >
                      {page}
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={handleNextPage}
                    disabled={currentPage === totalPages}
                    aria-label="Next page"
                    style={pageBtnStyle(false, currentPage === totalPages)}
                  >
                    <span>next</span>
                    <ChevronRight size={16} />
                  </button>
                </nav>
              )}

              {viewMode === 'infinite' && (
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
                    Showing {infiniteItems.length} of {filteredProducts.length} items
                  </span>
                  {hasMoreInfinite && (
                    <Button variant="leaf" onClick={loadMoreInfinite}>
                      load more products
                    </Button>
                  )}
                </div>
              )}
            </>
          ) : (
            <div
              style={{
                padding: '3rem 1.5rem',
                textAlign: 'center',
                borderRadius: 'var(--radius-card)',
                background: 'var(--paper)',
                border: '1px solid var(--leaf-border)',
              }}
            >
              <h3 style={{ marginBottom: '0.5rem' }}>No matching products</h3>
              <p style={{ marginBottom: '1.25rem' }}>
                No products match your current search or filter combination.
              </p>
              <Button variant="primary" onClick={resetFilters}>
                reset filters
              </Button>
            </div>
          )}

          <div className="grid-2" style={{ marginTop: '3.25rem' }}>
            <div style={calloutStyle}>
              <span className="eyebrow">Division C</span>
              <h3 style={{ marginTop: '0.45rem', marginBottom: '0.45rem' }}>Plantation Services</h3>
              <p style={{ fontSize: '0.92rem', marginBottom: '0.9rem' }}>
                Healthy nursery sapling supply, scientific cultivation guidance, Agarwood fungal
                inoculation support, contract farming partnerships, and Kolhapur farm tours.
              </p>
              <Link to="/plantation" style={{ color: 'var(--forest)', fontWeight: 600 }}>
                Explore Plantation Services →
              </Link>
            </div>

            <div style={calloutStyle}>
              <span className="eyebrow">Division D</span>
              <h3 style={{ marginTop: '0.45rem', marginBottom: '0.45rem' }}>
                End-to-End Export Services
              </h3>
              <p style={{ fontSize: '0.92rem', marginBottom: '0.9rem' }}>
                Worldwide sample dispatch, COA/lab report coordination where available, CITES/permit
                support, air &amp; sea cargo packaging, and private-label manufacturing.
              </p>
              <Link to="/quality-export" style={{ color: 'var(--forest)', fontWeight: 600 }}>
                View Quality &amp; Export Process →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Suspense fallback={null}>
        <WhatsAppCTA />
        <ProductModal product={selectedProduct} onClose={handleCloseModal} />
      </Suspense>
    </>
  );
}

const modeBtnStyle = (active) => ({
  minHeight: '30px',
  paddingInline: '0.8rem',
  borderRadius: 'var(--radius-pill)',
  fontSize: '0.76rem',
  fontWeight: 600,
  background: active ? 'var(--forest)' : 'transparent',
  color: active ? 'var(--on-forest)' : 'var(--ink-muted)',
  transition: 'background-color 0.18s ease, color 0.18s ease',
});

const pageBtnStyle = (active, disabled) => ({
  minWidth: '42px',
  height: '42px',
  paddingInline: '0.85rem',
  borderRadius: 'var(--radius-pill)',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.3rem',
  fontSize: '0.86rem',
  fontWeight: 600,
  background: active ? 'var(--forest)' : 'var(--paper)',
  color: active ? 'var(--on-forest)' : 'var(--ink)',
  border: active ? '1px solid var(--forest)' : '1px solid var(--leaf-border)',
  opacity: disabled ? 0.45 : 1,
  cursor: disabled ? 'not-allowed' : 'pointer',
});

const calloutStyle = {
  padding: '1.65rem',
  borderRadius: 'var(--radius-card)',
  background: 'var(--paper)',
  border: '1px solid var(--leaf-border)',
  boxShadow: 'var(--card-shadow)',
};
