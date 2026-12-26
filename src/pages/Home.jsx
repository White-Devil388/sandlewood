import { lazy, Suspense, useCallback, useMemo, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Droplets,
  Leaf,
  MapPin,
  MessageSquareText,
  Package,
  ShieldCheck,
  Trees,
} from 'lucide-react';
import HeroBanner from '../components/sections/HeroBanner';
import SectionHeading from '../components/ui/SectionHeading';
import BentoTile from '../components/ui/BentoTile';
import ProductCard from '../components/ui/ProductCard';
import SafeImage from '../components/ui/SafeImage';
import Button from '../components/ui/Button';
import FadeUp from '../components/animations/FadeUp';
import Stagger from '../components/animations/Stagger';
import { useReducedMotion } from '../components/animations/useReducedMotion';
import { products } from '../data/products';
import { company } from '../data/company';
import { galleryItems } from '../data/gallery';

const QuoteBand = lazy(() => import('../components/sections/QuoteBand'));
const ExportWorkflow = lazy(() => import('../components/sections/ExportWorkflow'));
const BuyerVoice = lazy(() => import('../components/sections/BuyerVoice'));
const ContactsLinks = lazy(() => import('../components/sections/ContactsLinks'));
const WhatsAppCTA = lazy(() => import('../components/sections/WhatsAppCTA'));
const ProductModal = lazy(() => import('../components/ui/ProductModal'));

const bentoTiles = [
  {
    id: 'bento-1',
    variant: 'image',
    title: 'sandalwood product focus',
    image: '/images/red-sandalwood-logs.jpg',
  },
  {
    id: 'bento-2',
    variant: 'text',
    title: 'Buyer-Focused Enquiry Support',
    description: 'Direct coordination for importers, perfumers, and wholesale buyers.',
    icon: MessageSquareText,
  },
  {
    id: 'bento-3',
    variant: 'text',
    title: 'Product & Packaging Information',
    description: 'Amber bottles, Tola vials, moisture-proof packs, and sealed wooden boxes.',
    icon: Package,
  },
  {
    id: 'bento-4',
    variant: 'image',
    title: 'essential oils',
    image: '/images/white-sandalwood-oil.jpg',
  },
  {
    id: 'bento-6',
    variant: 'text',
    title: 'Agarwood / Oud Range',
    description: 'High-resin Oud chips, hydro-distilled Oud oil, powder, and Bakhoor.',
    icon: Droplets,
  },
];

const homeTabs = [
  { id: 'featured', label: 'All Featured' },
  { id: 'sandalwood', label: 'Red & White Sandalwood' },
  { id: 'essential-oils', label: 'Essential Oils' },
  { id: 'agarwood', label: 'Agarwood / Oud' },
];

export default function Home() {
  const reduced = useReducedMotion();
  const [activeTab, setActiveTab] = useState('featured');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const triggerRef = useRef(null);

  const visibleProducts = useMemo(() => {
    return activeTab === 'featured'
      ? products.filter((p) => p.featured).slice(0, 9)
      : products.filter((p) => p.category === activeTab).slice(0, 9);
  }, [activeTab]);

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

  return (
    <>
      <Helmet>
        <title>SK GLOBAL EXPORTS | Pure Indian Sandalwood &amp; Essential Oils</title>
        <meta
          name="description"
          content="SK GLOBAL EXPORTS — Mumbai Head Office. Indian supplier and exporter of Red Sandalwood, White Sandalwood, Essential Oils, Agarwood Oud, and plantation services."
        />
        <meta property="og:title" content="SK GLOBAL EXPORTS | Pure Indian Sandalwood & Essential Oils" />
        <meta property="og:image" content={company.bannerImage} />
      </Helmet>

      <HeroBanner />

      {/* Why Buyers Choose Us — Bento Grid */}
      <section className="section">
        <div className="container">
          <SectionHeading
            title="WHY BUYERS CHOOSE US…"
            leftIcon={Leaf}
            align="center"
          />

          <Stagger className="grid-3">
            {bentoTiles.map((tile) => (
              <BentoTile
                key={tile.id}
                variant={tile.variant}
                title={tile.title}
                description={tile.description}
                image={tile.image}
                icon={tile.icon}
              />
            ))}
          </Stagger>

          <div className="cta-stack" style={{ marginTop: '2.25rem' }}>
            <Button variant="primary" full to="/contact">
              <span>contact us</span>
              <ArrowRight size={17} className="arrowIcon" aria-hidden="true" />
            </Button>
            <Button variant="leaf" full to="/products">
              <span>view products</span>
              <ArrowRight size={17} className="arrowIcon" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>

      {/* Quote Band with Botanical Sprigs & Landscape Strip */}
      <Suspense fallback={null}>
        <QuoteBand />
      </Suspense>

      {/* Products and Enquiry */}
      <section className="section">
        <div className="container">
          <SectionHeading
            title="PRODUCTS AND ENQUIRY"
            leftIcon={Leaf}
            rightIcon={Trees}
            intro="Explore our Red Sandalwood, White Sandalwood, Essential Oils, and Agarwood / Oud offerings."
            align="center"
          />

          <div
            role="tablist"
            aria-label="Filter home products"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '0.55rem',
              marginBottom: '2rem',
            }}
          >
            {homeTabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    minHeight: '40px',
                    padding: '0.45rem 1.15rem',
                    borderRadius: 'var(--radius-pill)',
                    fontSize: '0.86rem',
                    fontWeight: 600,
                    background: active ? 'var(--forest)' : 'var(--leaf)',
                    color: active ? 'var(--on-forest)' : 'var(--forest-ink)',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="grid-3">
            {visibleProducts.map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                index={idx}
                onViewDetails={handleViewDetails}
              />
            ))}
          </div>

          <div className="cta-stack" style={{ marginTop: '2.25rem' }}>
            <Button variant="primary" full to="/products">
              <span>other products</span>
              <ArrowRight size={17} className="arrowIcon" aria-hidden="true" />
            </Button>
            <Button variant="leaf" full to="/contact">
              <span>contact us</span>
              <ArrowRight size={17} className="arrowIcon" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>

      <div className="leaf-rule" />

      {/* Explore Red vs White Sandalwood */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Botanical Focus"
            title="RED VS. WHITE SANDALWOOD"
            intro="Understanding the distinct heartwood character and commercial applications of India's two prized sandalwood species."
          />

          <div className="grid-2">
            <FadeUp>
              <div
                style={{
                  padding: '1.85rem',
                  borderRadius: 'var(--radius-card)',
                  background: 'var(--paper)',
                  border: '1px solid var(--leaf-border)',
                  borderLeft: '4px solid var(--sandalwood)',
                  boxShadow: 'var(--card-shadow)',
                  height: '100%',
                }}
              >
                <span style={{ fontSize: '0.8rem', fontStyle: 'italic', color: 'var(--sandalwood)', fontWeight: 600 }}>
                  Pterocarpus santalinus
                </span>
                <h3 style={{ fontSize: '1.65rem', marginTop: '0.35rem', marginBottom: '0.65rem' }}>
                  Red Sandalwood
                </h3>
                <p style={{ marginBottom: '1.15rem' }}>
                  Deep red-brown heartwood offered as whole logs, billets, ultra-fine powder, and
                  uniform chips for luxury furniture, fine carving, handicrafts, natural dye,
                  Ayurveda, and incense.
                </p>
                <Button variant="outline-sm" to="/products?category=sandalwood">
                  <span>view red sandalwood</span>
                  <ArrowRight size={14} className="arrowIcon" aria-hidden="true" />
                </Button>
              </div>
            </FadeUp>

            <FadeUp delay={0.08}>
              <div
                style={{
                  padding: '1.85rem',
                  borderRadius: 'var(--radius-card)',
                  background: 'var(--paper)',
                  border: '1px solid var(--leaf-border)',
                  borderLeft: '4px solid var(--forest)',
                  boxShadow: 'var(--card-shadow)',
                  height: '100%',
                }}
              >
                <span style={{ fontSize: '0.8rem', fontStyle: 'italic', color: 'var(--forest)', fontWeight: 600 }}>
                  Santalum album
                </span>
                <h3 style={{ fontSize: '1.65rem', marginTop: '0.35rem', marginBottom: '0.65rem' }}>
                  White Sandalwood
                </h3>
                <p style={{ marginBottom: '1.15rem' }}>
                  Light cream to pale yellow heartwood with lasting aromatic profile. Offered as
                  logs, finely milled powder, distillation-grade chips, and steam-distilled White
                  Sandalwood Essential Oil.
                </p>
                <Button variant="outline-sm" to="/products?category=essential-oils">
                  <span>view white sandalwood &amp; oil</span>
                  <ArrowRight size={14} className="arrowIcon" aria-hidden="true" />
                </Button>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* About / Sourcing Editorial Section */}
      <section className="section section-paper">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center' }}>
            <FadeUp>
              <div
                style={{
                  borderRadius: 'var(--radius-card)',
                  overflow: 'hidden',
                  border: '1px solid var(--leaf-border)',
                  boxShadow: 'var(--card-shadow)',
                  background: 'var(--forest-deep)',
                  aspectRatio: '16 / 9',
                }}
              >
                <video
                  src="/videos/plantation-aerial.mp4"
                  poster="/images/plantation-kolhapur.jpg"
                  autoPlay={!reduced}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label="Aerial view of Sandalwood plantation"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
              </div>
            </FadeUp>

            <FadeUp delay={0.08}>
              <span className="eyebrow">Mumbai Head Office · Pan-India Sourcing</span>
              <h2 style={{ marginTop: '0.5rem', marginBottom: '0.9rem', textTransform: 'uppercase' }}>
                From Indian Plantations to Global Buyers
              </h2>
              <p style={{ marginBottom: '1rem' }}>
                Headquartered in Mumbai, Maharashtra, SK GLOBAL EXPORTS connects international B2B
                buyers with Indian Sandalwood, Essential Oils, and Agarwood / Oud products alongside
                plantation services in Kolhapur and partner farms across Karnataka, Tamil Nadu,
                Assam, Arunachal Pradesh, and North-East India.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', marginBottom: '1.35rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', color: 'var(--ink)' }}>
                  <MapPin size={17} color="var(--forest)" aria-hidden="true" />
                  <span>Mumbai Head Office — Export &amp; Buyer Coordination</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', color: 'var(--ink)' }}>
                  <Trees size={17} color="var(--forest)" aria-hidden="true" />
                  <span>Kolhapur Plantations &amp; Guided Buyer Farm Tours</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', color: 'var(--ink)' }}>
                  <ShieldCheck size={17} color="var(--forest)" aria-hidden="true" />
                  <span>Documentation &amp; Permit Coordination Available on Request</span>
                </div>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <Button variant="primary" to="/plantation">
                  <span>explore plantations</span>
                  <ArrowRight size={16} className="arrowIcon" aria-hidden="true" />
                </Button>
                <Button variant="leaf" to="/about">
                  <span>about our company</span>
                  <ArrowRight size={16} className="arrowIcon" aria-hidden="true" />
                </Button>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      <Suspense fallback={null}>
        <ExportWorkflow />

        {/* Deep-green Torn Buyer Voice / Requirement Card */}
        <BuyerVoice />
      </Suspense>

      {/* Gallery Preview */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Visual Showcase"
            title="PRODUCTS & ESTATE GALLERY"
            intro="A glimpse of our Sandalwood logs, essential oils, Agarwood chips, distillation craft, and plantation estates."
            align="center"
          />

          <div className="grid-3">
            {galleryItems.slice(0, 6).map((item, idx) => (
              <FadeUp key={item.id} delay={idx * 0.04}>
                <Link
                  to="/gallery"
                  style={{
                    display: 'block',
                    borderRadius: 'var(--radius-card)',
                    overflow: 'hidden',
                    border: '1px solid var(--leaf-border)',
                    aspectRatio: '4 / 3',
                    position: 'relative',
                    boxShadow: 'var(--card-shadow)',
                    transition: 'transform 0.28s ease, border-color 0.28s ease',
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
                      background: 'linear-gradient(180deg, transparent 0%, rgba(58, 18, 14, 0.88) 100%)',
                    }}
                  >
                    <div style={{ fontSize: '0.7rem', color: 'var(--leaf)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                      {item.category}
                    </div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', color: 'var(--on-forest)' }}>
                      {item.title}
                    </div>
                  </div>
                </Link>
              </FadeUp>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <Button variant="primary" to="/gallery">
              <span>open full gallery</span>
              <ArrowRight size={16} className="arrowIcon" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>

      <div className="leaf-rule" />

      {/* Contacts Link-Button Block & Torn Forest CTA Band */}
      <Suspense fallback={null}>
        <ContactsLinks />
        <WhatsAppCTA />
      </Suspense>

      <Suspense fallback={null}>
        <ProductModal product={selectedProduct} onClose={handleCloseModal} />
      </Suspense>
    </>
  );
}
