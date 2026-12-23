import { lazy, Suspense } from 'react';
import { Helmet } from 'react-helmet-async';
import { FileText } from 'lucide-react';
import PageHero from '../components/sections/PageHero';
import WhatsAppButton from '../components/ui/WhatsAppButton';
import SpotlightCard from '../components/reactbits/SpotlightCard';
import Stagger from '../components/animations/Stagger';
import { exportServicesList } from '../data/exportSteps';

const ExportWorkflow = lazy(() => import('../components/sections/ExportWorkflow'));
const WhatsAppCTA = lazy(() => import('../components/sections/WhatsAppCTA'));

export default function QualityExport() {
  return (
    <>
      <Helmet>
        <title>Quality &amp; Export Coordination | SK GLOBAL EXPORTS</title>
        <meta
          name="description"
          content="Export coordination, sample dispatch, packaging formats, and documentation support at SK GLOBAL EXPORTS."
        />
      </Helmet>

      <PageHero
        eyebrow="Division D · Export Support"
        title="quality & export coordination"
        subtitle="Clear buyer communication covering sample dispatch, packaging specifications, and legal sourcing documentation coordination."
        image="/images/white-sandalwood-oil.jpg"
        alt="White Sandalwood Essential Oil amber glass bottles"
        variant={0}
      />

      <section className="section">
        <div className="container">

          <Stagger className="grid-3">
            {exportServicesList.map((srv) => (
              <SpotlightCard
                key={srv.id}
                style={{
                  padding: '1.65rem',
                  borderRadius: 'var(--radius-card)',
                  background: 'var(--paper)',
                  border: '1px solid var(--leaf-border)',
                  boxShadow: 'var(--card-shadow)',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.55rem',
                }}
              >
                <FileText size={22} color="var(--forest)" aria-hidden="true" />
                <h3 style={{ fontSize: '1.28rem', marginTop: '0.55rem', marginBottom: '0.35rem' }}>
                  {srv.title}
                </h3>
                <p style={{ fontSize: '0.92rem' }}>{srv.description}</p>
                <span
                  style={{
                    marginTop: 'auto',
                    paddingTop: '0.65rem',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    color: 'var(--forest)',
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                  }}
                >
                  {srv.status}
                </span>
              </SpotlightCard>
            ))}
          </Stagger>

          <div style={{ marginTop: '2.25rem', display: 'flex', justifyContent: 'center' }}>
            <WhatsAppButton
              label="request documentation & specifications"
              message="Hello SK GLOBAL EXPORTS, I would like to request product specifications, packaging options, and export documentation details."
            />
          </div>
        </div>
      </section>

      <div className="leaf-rule" />

      <Suspense fallback={null}>
        <ExportWorkflow />

        <WhatsAppCTA
          title="Need Export Packaging or Documentation Details?"
          description="Reach out to our Mumbai Head Office desk for lot-specific specifications and export coordination."
        />
      </Suspense>
    </>
  );
}
