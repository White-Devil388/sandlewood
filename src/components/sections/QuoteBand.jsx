import BotanicalSprig from '../ui/BotanicalSprig';
import SafeImage from '../ui/SafeImage';
import TornEdge from '../ui/TornEdge';
import FadeUp from '../animations/FadeUp';

export default function QuoteBand() {
  return (
    <section
      className="section-paper"
      style={{ position: 'relative', overflow: 'hidden', paddingTop: 'clamp(3rem, 5vw, 4.5rem)' }}
    >
      <div className="container" style={{ position: 'relative', textAlign: 'center', zIndex: 2 }}>
        <div style={{ position: 'absolute', top: '-1rem', right: '0.5rem' }}>
          <BotanicalSprig size={105} />
        </div>
        <div style={{ position: 'absolute', bottom: '-0.5rem', left: '0.5rem' }}>
          <BotanicalSprig size={95} flip />
        </div>

        <FadeUp>
          <span
            style={{
              display: 'inline-block',
              fontSize: '0.82rem',
              textTransform: 'lowercase',
              letterSpacing: '0.1em',
              color: 'var(--ink-muted)',
              marginBottom: '0.65rem',
            }}
          >
            our motto
          </span>
          <blockquote
            style={{
              fontFamily: 'var(--font-display)',
              fontStyle: 'italic',
              fontWeight: 500,
              fontSize: 'clamp(1.75rem, 3.6vw, 2.85rem)',
              color: 'var(--ink)',
              maxWidth: '720px',
              marginInline: 'auto',
              lineHeight: 1.25,
            }}
          >
            “Pure Wood. Pure Oil. Pure Trust.”
          </blockquote>
        </FadeUp>
      </div>

      <div
        style={{
          position: 'relative',
          height: 'clamp(150px, 22vw, 240px)',
          marginTop: '2.25rem',
          overflow: 'hidden',
        }}
      >
        <SafeImage
          src="/images/red-sandalwood-field-1.jpg"
          alt="Indian Sandalwood plantation rows"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, var(--paper) 0%, rgba(248,250,238,0.15) 55%, transparent 100%)',
          }}
        />
        <div style={{ position: 'absolute', bottom: -1, left: 0, right: 0 }}>
          <TornEdge position="bottom" color="var(--cream)" variant={1} />
        </div>
      </div>
    </section>
  );
}
