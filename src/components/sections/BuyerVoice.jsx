import { useCallback, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import TornEdge from '../ui/TornEdge';
import SafeImage from '../ui/SafeImage';
import WhatsAppButton from '../ui/WhatsAppButton';
import { testimonials } from '../../data/testimonials';

export default function BuyerVoice() {
  const [idx, setIdx] = useState(0);
  const hasReviews = testimonials.length > 0;
  const active = hasReviews ? testimonials[idx] : null;

  const handlePrev = useCallback(() => {
    setIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  const handleNext = useCallback(() => {
    setIdx((prev) => (prev + 1) % testimonials.length);
  }, []);

  return (
    <section className="section-forest" style={{ position: 'relative' }}>
      <TornEdge position="top" color="var(--cream)" variant={0} />

      <div className="container" style={{ paddingBlock: 'clamp(2.5rem, 5vw, 4rem)', textAlign: 'center' }}>
        <h2
          style={{
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            marginBottom: '2rem',
            color: 'var(--on-forest)',
          }}
        >
          WHAT BUYERS SAY
        </h2>

        <div
          style={{
            position: 'relative',
            maxWidth: '640px',
            marginInline: 'auto',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
          }}
        >
          {hasReviews && (
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                border: '1px solid rgba(242,245,227,0.45)',
                color: 'var(--on-forest)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <ChevronLeft size={18} />
            </button>
          )}

          <div
            style={{
              flex: 1,
              position: 'relative',
              background: 'var(--paper)',
              color: 'var(--ink)',
              borderRadius: 'var(--radius-card)',
              padding: '1.75rem 1.5rem',
              boxShadow: '0 16px 36px rgba(0, 0, 0, 0.18)',
              textAlign: hasReviews ? 'left' : 'center',
            }}
          >
            {hasReviews && active ? (
              <>
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: '-14px',
                    left: '16px',
                    width: '34px',
                    height: '34px',
                    borderRadius: '50%',
                    background: 'var(--star)',
                    color: '#FFFFFF',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Star size={17} fill="currentColor" />
                </span>
                <div style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--ink)' }}>
                  {active.name}
                </div>
                {active.date && (
                  <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', marginBottom: '0.6rem' }}>
                    {active.date}
                  </div>
                )}
                <p style={{ color: 'var(--ink-muted)', fontSize: '0.94rem' }}>{active.text}</p>
              </>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.85rem' }}>
                <h3 style={{ fontSize: '1.45rem', color: 'var(--ink)' }}>
                  Tell us your requirement
                </h3>
                <p style={{ color: 'var(--ink-muted)', maxWidth: '440px', fontSize: '0.92rem' }}>
                  Share your product specifications, packaging format, and destination port with our
                  Mumbai Head Office team for a prompt B2B response.
                </p>
                <WhatsAppButton
                  label="enquire on whatsapp"
                  message="Hello SK GLOBAL EXPORTS, I would like to share my Sandalwood / Agarwood product requirement."
                />
              </div>
            )}
          </div>

          {hasReviews && (
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                border: '1px solid rgba(242,245,227,0.45)',
                color: 'var(--on-forest)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <ChevronRight size={18} />
            </button>
          )}
        </div>

        {/* Product visual below card (matches reference composition) */}
        <div
          style={{
            maxWidth: '240px',
            margin: '1.75rem auto 0',
            borderRadius: 'var(--radius-card)',
            overflow: 'hidden',
            border: '2px solid rgba(184, 219, 112, 0.5)',
            boxShadow: '0 12px 28px rgba(0,0,0,0.22)',
          }}
        >
          <SafeImage
            src="/images/white-sandalwood-oil.jpg"
            alt="White Sandalwood Essential Oil bottle"
            label="White Sandalwood Essential Oil"
            style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover' }}
          />
        </div>
      </div>

      <TornEdge position="bottom" color="var(--cream)" variant={2} />
    </section>
  );
}
