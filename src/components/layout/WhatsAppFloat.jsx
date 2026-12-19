import { MessageCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { buildWhatsAppLink, hasConfiguredWhatsApp } from '../../utils/whatsapp';

export default function WhatsAppFloat() {
  const navigate = useNavigate();
  const configured = hasConfiguredWhatsApp();
  const href = configured
    ? buildWhatsAppLink(
        'Hello SK GLOBAL EXPORTS, I would like to discuss Sandalwood / Agarwood export enquiries.'
      )
    : null;

  const sharedStyle = {
    position: 'fixed',
    bottom: '1.35rem',
    right: '1.35rem',
    zIndex: 'var(--z-sticky)',
    height: '48px',
    padding: '0 1.15rem',
    borderRadius: '999px',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    background: 'var(--whatsapp)',
    color: '#062112',
    fontWeight: 600,
    fontSize: '0.88rem',
    boxShadow: '0 10px 24px rgba(31, 68, 48, 0.25)',
  };

  if (configured && href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        style={sharedStyle}
        aria-label="Enquire on WhatsApp"
      >
        <MessageCircle size={19} aria-hidden="true" />
        <span>whatsapp</span>
      </a>
    );
  }

  return (
    <button
      type="button"
      style={sharedStyle}
      aria-label="WhatsApp Enquiry"
      title="WhatsApp placeholder active — opens export enquiry form"
      onClick={() => navigate('/contact', { state: { whatsappPlaceholder: true } })}
    >
      <MessageCircle size={19} aria-hidden="true" />
      <span>enquire</span>
    </button>
  );
}
