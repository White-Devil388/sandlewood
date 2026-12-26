import { lazy, Suspense } from 'react';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Building2, Compass, PackageCheck } from 'lucide-react';
import PageHero from '../components/sections/PageHero';
import Button from '../components/ui/Button';
import WhatsAppButton from '../components/ui/WhatsAppButton';
import SpotlightCard from '../components/reactbits/SpotlightCard';
import FadeUp from '../components/animations/FadeUp';
import { useReducedMotion } from '../components/animations/useReducedMotion';
import { company } from '../data/company';

const WhatsAppCTA = lazy(() => import('../components/sections/WhatsAppCTA'));

export default function About() {
  const reduced = useReducedMotion();

  return (
    <>
      <Helmet>
        <title>About Us | SK GLOBAL EXPORTS</title>
        <meta
          name="description"
          content="Learn about SK GLOBAL EXPORTS — Mumbai-headquartered Indian Sandalwood, Essential Oil, and Agarwood Oud exporter."
        />
      </Helmet>

      <PageHero
        eyebrow="Company Profile"
        title="about sk global exports"
        subtitle="A Mumbai-headquartered Indian enterprise focused on Red Sandalwood, White Sandalwood, Essential Oils, Agarwood / Oud, and plantation services for international B2B buyers."
        image="/images/red-sandalwood-field-1.jpg"
        alt="Indian Sandalwood plantation rows"
        variant={0}
      />

      <section className="section">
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
                  aspectRatio: '16 / 10',
                }}
              >
                <video
                  src="/videos/hero-precious-woods.mp4"
                  poster="/images/sk-banner.jpg"
                  autoPlay={!reduced}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label="SK GLOBAL EXPORTS showcase video"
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
              <h2 style={{ marginBottom: '0.85rem', textTransform: 'uppercase' }}>
                Pure Wood. Pure Oil. Pure Trust.
              </h2>
              <p style={{ marginBottom: '0.95rem' }}>
                SK GLOBAL EXPORTS works with international importers, distributors, perfumery houses,
                incense manufacturers, and wholesale buyers seeking authentic Indian Sandalwood and
                Agarwood / Oud products.
              </p>
              <p style={{ marginBottom: '1.35rem' }}>
                From our Head Office in Mumbai, Maharashtra, we coordinate product enquiries,
                specification discussions, packaging customization, and export logistics across our
                core product divisions.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <Button variant="primary" to="/products">
                  <span>explore products</span>
                  <ArrowRight size={16} className="arrowIcon" aria-hidden="true" />
                </Button>
                <WhatsAppButton
                  label="connect on whatsapp"
                  message="Hello SK GLOBAL EXPORTS, I would like to learn more about your company and export capabilities."
                />
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      <section className="section section-paper">
        <div className="container">
          <div className="grid-3">
            <FadeUp>
              <SpotlightCard style={cardStyle}>
                <Building2 size={24} color="var(--forest)" aria-hidden="true" />
                <h3 style={{ marginTop: '0.8rem', marginBottom: '0.45rem' }}>
                  {company.headOfficeLabel}
                </h3>
                <p style={{ fontSize: '0.92rem' }}>{company.headOfficeAddress}</p>
              </SpotlightCard>
            </FadeUp>

            <FadeUp delay={0.08}>
              <SpotlightCard style={cardStyle}>
                <Compass size={24} color="var(--forest)" aria-hidden="true" />
                <h3 style={{ marginTop: '0.8rem', marginBottom: '0.45rem' }}>
                  Sourcing &amp; Plantations
                </h3>
                <p style={{ fontSize: '0.92rem' }}>
                  Own plantations in Kolhapur, Maharashtra, complemented by partner farms across
                  Karnataka, Tamil Nadu, Assam, Arunachal Pradesh, and North-East India.
                </p>
              </SpotlightCard>
            </FadeUp>

            <FadeUp delay={0.16}>
              <SpotlightCard style={cardStyle}>
                <PackageCheck size={24} color="var(--forest)" aria-hidden="true" />
                <h3 style={{ marginTop: '0.8rem', marginBottom: '0.45rem' }}>
                  B2B Export Readiness
                </h3>
                <p style={{ fontSize: '0.92rem' }}>
                  Dedicated support for sample dispatches, packaging specifications, and legal
                  sourcing documentation coordination on buyer request.
                </p>
              </SpotlightCard>
            </FadeUp>
          </div>
        </div>
      </section>

      <Suspense fallback={null}>
        <WhatsAppCTA />
      </Suspense>
    </>
  );
}

const cardStyle = {
  padding: '1.75rem',
  borderRadius: 'var(--radius-card)',
  background: 'var(--cream)',
  border: '1px solid var(--leaf-border)',
  boxShadow: 'var(--card-shadow)',
  height: '100%',
};
