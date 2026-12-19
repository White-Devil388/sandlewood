import { ArrowRight, MessageCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../ui/Button';
import { company } from '../../data/company';
import { buildWhatsAppLink, hasConfiguredWhatsApp } from '../../utils/whatsapp';

export default function ContactsLinks() {
  const navigate = useNavigate();
  const waConfigured = hasConfiguredWhatsApp();
  const waHref = waConfigured
    ? buildWhatsAppLink('Hello SK GLOBAL EXPORTS, I would like to discuss an export enquiry.')
    : null;

  const hasEmail = company.email && !company.email.includes('Insert');
  const socialEntries = Object.entries(company.socialLinks || {}).filter(
    ([, url]) => Boolean(url && !url.includes('Insert'))
  );

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: '520px', textAlign: 'center' }}>
        <h2
          style={{
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            marginBottom: '1.5rem',
          }}
        >
          CONTACTS
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
          <Button variant="leaf" full to="/contact">
            <span>our website enquiry form</span>
            <ArrowRight size={17} className="arrowIcon" aria-hidden="true" />
          </Button>

          {waConfigured && waHref ? (
            <Button variant="leaf" full href={waHref} target="_blank">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                <MessageCircle size={16} aria-hidden="true" />
                whatsapp us
              </span>
              <ArrowRight size={17} className="arrowIcon" aria-hidden="true" />
            </Button>
          ) : (
            <Button
              variant="leaf"
              full
              onClick={() => navigate('/contact', { state: { whatsappPlaceholder: true } })}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                <MessageCircle size={16} aria-hidden="true" />
                whatsapp us
              </span>
              <ArrowRight size={17} className="arrowIcon" aria-hidden="true" />
            </Button>
          )}

          {hasEmail ? (
            <Button variant="leaf" full href={`mailto:${company.email}`}>
              <span>email us</span>
              <ArrowRight size={17} className="arrowIcon" aria-hidden="true" />
            </Button>
          ) : (
            <Button variant="leaf" full to="/contact">
              <span>email us</span>
              <ArrowRight size={17} className="arrowIcon" aria-hidden="true" />
            </Button>
          )}

          {socialEntries.map(([platform, url]) => (
            <Button key={platform} variant="leaf" full href={url} target="_blank">
              <span>{platform}</span>
              <ArrowRight size={17} className="arrowIcon" aria-hidden="true" />
            </Button>
          ))}
        </div>

        <p style={{ marginTop: '1.35rem', fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
          Head Office: {company.headOfficeAddress}
        </p>
      </div>
    </section>
  );
}
