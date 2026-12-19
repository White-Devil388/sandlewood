import { MessageCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from './Button';
import { buildWhatsAppLink, hasConfiguredWhatsApp } from '../../utils/whatsapp';

export default function WhatsAppButton({
  message,
  productName,
  label = 'enquire on whatsapp',
  size = 'md',
  full = false,
  mobileFull = false,
  className = '',
}) {
  const navigate = useNavigate();
  const configured = hasConfiguredWhatsApp();
  const href = configured ? buildWhatsAppLink(message) : null;

  if (configured && href) {
    return (
      <Button
        variant="whatsapp"
        size={size}
        full={full}
        mobileFull={mobileFull}
        href={href}
        target="_blank"
        className={className}
      >
        <MessageCircle size={17} aria-hidden="true" />
        <span>{label}</span>
      </Button>
    );
  }

  return (
    <Button
      variant="whatsapp"
      size={size}
      full={full}
      mobileFull={mobileFull}
      className={className}
      title="WhatsApp number placeholder active — opens export enquiry form"
      onClick={() =>
        navigate('/contact', {
          state: { preselectedProduct: productName || '', whatsappPlaceholder: true },
        })
      }
    >
      <MessageCircle size={17} aria-hidden="true" />
      <span>{label}</span>
    </Button>
  );
}
