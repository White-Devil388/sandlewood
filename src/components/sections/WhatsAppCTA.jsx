import { ArrowRight } from 'lucide-react';
import FadeUp from '../animations/FadeUp';
import Button from '../ui/Button';
import WhatsAppButton from '../ui/WhatsAppButton';
import TornEdge from '../ui/TornEdge';

export default function WhatsAppCTA({
  title = 'Looking for Indian Sandalwood Products?',
  description = 'Connect with SK GLOBAL EXPORTS for product details, packaging information, and export enquiries.',
}) {
  return (
    <section className="section-forest" style={{ position: 'relative' }}>
      <TornEdge position="top" color="var(--cream)" variant={1} />
      <div className="container" style={{ paddingBlock: 'clamp(2.25rem, 4.5vw, 3.5rem)' }}>
        <FadeUp>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1.5rem',
            }}
          >
            <div style={{ maxWidth: '620px' }}>
              <span className="eyebrow">Direct Export Desk</span>
              <h2 style={{ marginTop: '0.5rem', marginBottom: '0.5rem' }}>{title}</h2>
              <p>{description}</p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <WhatsAppButton
                label="enquire on whatsapp"
                message="Hello SK GLOBAL EXPORTS, I would like product details and an export quotation."
              />
              <Button variant="leaf" to="/contact">
                <span>contact our team</span>
                <ArrowRight size={16} className="arrowIcon" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </FadeUp>
      </div>
      <TornEdge position="bottom" color="var(--cream)" variant={0} />
    </section>
  );
}
