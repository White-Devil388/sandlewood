import { company } from '../data/company';

export function hasConfiguredWhatsApp() {
  const raw = company.whatsappNumber || '';
  if (raw.includes('Insert') || raw.includes('[')) return false;
  const digits = raw.replace(/\D/g, '');
  return digits.length >= 10;
}

export function buildWhatsAppLink(message) {
  if (!hasConfiguredWhatsApp()) {
    return null;
  }
  const digits = company.whatsappNumber.replace(/\D/g, '');
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${digits}?text=${encoded}`;
}

export function buildProductWhatsAppMessage(productName) {
  return `Hello SK GLOBAL EXPORTS, I would like product details and a quotation for ${productName}. Please share available specifications and packaging options.`;
}

export function buildEnquiryWhatsAppMessage(formData) {
  const lines = [
    'Hello SK GLOBAL EXPORTS, I would like to submit an export enquiry:',
    `Name: ${formData.name || '-'}`,
    formData.company ? `Company: ${formData.company}` : null,
    `Country: ${formData.country || '-'}`,
    `Product: ${formData.product || '-'}`,
    formData.quantity ? `Required Quantity: ${formData.quantity}` : null,
    formData.email ? `Email: ${formData.email}` : null,
    formData.phone ? `WhatsApp / Phone: ${formData.phone}` : null,
    formData.message ? `Message: ${formData.message}` : null,
  ].filter(Boolean);

  return lines.join('\n');
}
