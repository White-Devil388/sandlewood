import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { Building2, CheckCircle2, Mail, MapPin, MessageCircle } from 'lucide-react';
import PageHero from '../components/sections/PageHero';
import Button from '../components/ui/Button';
import WhatsAppButton from '../components/ui/WhatsAppButton';
import { company } from '../data/company';
import { products } from '../data/products';
import { validateEnquiryForm } from '../utils/validators';
import { buildEnquiryWhatsAppMessage, hasConfiguredWhatsApp } from '../utils/whatsapp';

const productOptions = [
  ...products.map((p) => p.name),
  'Plantation Services / Saplings',
  'Kolhapur Farm Tour',
  'Private Label / Export Support',
];

export default function Contact() {
  const location = useLocation();
  const preselected = location.state?.preselectedProduct || '';
  const fromPlaceholder = Boolean(location.state?.whatsappPlaceholder);

  const [form, setForm] = useState({
    name: '',
    company: '',
    country: '',
    product: preselected || productOptions[0],
    quantity: '',
    email: '',
    phone: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);
  const nameInputRef = useRef(null);

  useEffect(() => {
    if (preselected) {
      setForm((prev) => ({ ...prev, product: preselected }));
    }
  }, [preselected]);

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();
      const errs = validateEnquiryForm(form);
      setErrors(errs);
      if (Object.keys(errs).length > 0) {
        if (errs.name) nameInputRef.current?.focus();
        return;
      }

      console.log('SK GLOBAL EXPORTS — Export Enquiry (frontend-only):', form);
      setSubmittedData({ ...form });
    },
    [form]
  );

  const handleReset = useCallback(() => setSubmittedData(null), []);

  const whatsappConfigured = useMemo(() => hasConfiguredWhatsApp(), []);
  const hasMapUrl = useMemo(
    () => Boolean(company.googleMapsEmbedUrl && !company.googleMapsEmbedUrl.includes('Insert')),
    []
  );

  return (
    <>
      <Helmet>
        <title>Contact Us | SK GLOBAL EXPORTS</title>
        <meta
          name="description"
          content="Submit an international B2B export enquiry to SK GLOBAL EXPORTS, Mumbai Head Office."
        />
      </Helmet>

      <PageHero
        eyebrow="B2B Export Desk"
        title="contact sk global exports"
        subtitle="Share your product requirements, destination country, and estimated volume. Our Mumbai Head Office team will coordinate specifications and quotations."
        image="/images/red-sandalwood-field-2.jpg"
        alt="Sandalwood plantation canopy"
        variant={2}
      />

      <section className="section">
        <div className="container">

          {fromPlaceholder && !whatsappConfigured && (
            <div
              role="status"
              style={{
                marginBottom: '1.5rem',
                padding: '1rem 1.25rem',
                borderRadius: 'var(--radius-card)',
                background: 'var(--leaf-soft)',
                border: '1px solid var(--leaf-border)',
                color: 'var(--forest-ink)',
                fontSize: '0.92rem',
              }}
            >
              <strong>Admin Notice:</strong> Direct WhatsApp link is awaiting the official WhatsApp
              number in <code>src/data/company.js</code>. Please use the export enquiry form below.
            </div>
          )}

          <div className="grid-2" style={{ alignItems: 'start' }}>
            <div
              style={{
                padding: 'clamp(1.5rem, 3vw, 2rem)',
                borderRadius: 'var(--radius-card)',
                background: 'var(--paper)',
                border: '1px solid var(--leaf-border)',
                boxShadow: 'var(--card-shadow)',
              }}
            >
              {submittedData ? (
                <div style={{ textAlign: 'center', paddingBlock: '1.5rem' }}>
                  <CheckCircle2
                    size={40}
                    color="var(--forest)"
                    style={{ marginInline: 'auto', marginBottom: '0.75rem' }}
                  />
                  <h2 style={{ fontSize: '1.75rem', marginBottom: '0.6rem' }}>
                    Enquiry Recorded Locally
                  </h2>
                  <p style={{ marginBottom: '1.25rem' }}>
                    Thank you, <strong>{submittedData.name}</strong>. Because this is a
                    frontend-only website, your enquiry has been validated and logged locally in
                    the browser console (not sent to a server).
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem' }}>
                    <WhatsAppButton
                      label="continue on whatsapp"
                      productName={submittedData.product}
                      message={buildEnquiryWhatsAppMessage(submittedData)}
                    />
                    <Button variant="leaf" onClick={handleReset}>
                      new enquiry
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate style={{ display: 'grid', gap: '0.95rem' }}>
                  <div className="grid-2" style={{ gap: '0.95rem' }}>
                    <div>
                      <label htmlFor="enq-name" style={labelStyle}>
                        Name *
                      </label>
                      <input
                        ref={nameInputRef}
                        id="enq-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        style={inputStyle}
                        placeholder="Your full name"
                      />
                      {errors.name && <span style={errorStyle}>{errors.name}</span>}
                    </div>

                    <div>
                      <label htmlFor="enq-company" style={labelStyle}>
                        Company (Optional)
                      </label>
                      <input
                        id="enq-company"
                        type="text"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        style={inputStyle}
                        placeholder="Company / organization"
                      />
                    </div>
                  </div>

                  <div className="grid-2" style={{ gap: '0.95rem' }}>
                    <div>
                      <label htmlFor="enq-country" style={labelStyle}>
                        Country *
                      </label>
                      <input
                        id="enq-country"
                        type="text"
                        value={form.country}
                        onChange={(e) => setForm({ ...form, country: e.target.value })}
                        style={inputStyle}
                        placeholder="Destination country"
                      />
                      {errors.country && <span style={errorStyle}>{errors.country}</span>}
                    </div>

                    <div>
                      <label htmlFor="enq-quantity" style={labelStyle}>
                        Required Quantity (Optional)
                      </label>
                      <input
                        id="enq-quantity"
                        type="text"
                        value={form.quantity}
                        onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                        style={inputStyle}
                        placeholder="e.g. 25 Kg / 500 ml / Sample"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="enq-product" style={labelStyle}>
                      Product / Service *
                    </label>
                    <select
                      id="enq-product"
                      value={form.product}
                      onChange={(e) => setForm({ ...form, product: e.target.value })}
                      style={inputStyle}
                    >
                      {productOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.product && <span style={errorStyle}>{errors.product}</span>}
                  </div>

                  <div className="grid-2" style={{ gap: '0.95rem' }}>
                    <div>
                      <label htmlFor="enq-email" style={labelStyle}>
                        Email (Optional)
                      </label>
                      <input
                        id="enq-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        style={inputStyle}
                        placeholder="buyer@company.com"
                      />
                      {errors.email && <span style={errorStyle}>{errors.email}</span>}
                    </div>

                    <div>
                      <label htmlFor="enq-phone" style={labelStyle}>
                        WhatsApp / Phone (Optional)
                      </label>
                      <input
                        id="enq-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        style={inputStyle}
                        placeholder="+XX XXXXXXXXXX"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="enq-msg" style={labelStyle}>
                      Message (Optional)
                    </label>
                    <textarea
                      id="enq-msg"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      style={inputStyle}
                      placeholder="Packaging preference, target port, or sample request details..."
                    />
                  </div>

                  <Button variant="primary" type="submit">
                    submit export enquiry
                  </Button>
                </form>
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div
                style={{
                  padding: '1.85rem',
                  borderRadius: 'var(--radius-card)',
                  background: 'var(--paper)',
                  border: '1px solid var(--leaf-border)',
                  boxShadow: 'var(--card-shadow)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                }}
              >
                <span className="eyebrow">Office &amp; Direct Desk</span>
                <h2 style={{ fontSize: '1.65rem' }}>{company.headOfficeLabel}</h2>

                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                  <Building2 size={19} color="var(--forest)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--forest)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 700 }}>
                      Address
                    </div>
                    <div style={{ color: 'var(--ink-muted)', fontSize: '0.94rem' }}>
                      {company.headOfficeAddress}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                  <MessageCircle size={19} color="var(--forest)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--forest)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 700 }}>
                      WhatsApp / Phone
                    </div>
                    <div style={{ color: 'var(--ink-muted)', fontSize: '0.94rem' }}>
                      {company.whatsappNumber}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                  <Mail size={19} color="var(--forest)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--forest)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 700 }}>
                      Official Email
                    </div>
                    <div style={{ color: 'var(--ink-muted)', fontSize: '0.94rem' }}>
                      {company.email}
                    </div>
                  </div>
                </div>
              </div>

              <div
                style={{
                  minHeight: '220px',
                  borderRadius: 'var(--radius-card)',
                  background: 'var(--paper)',
                  border: '1px dashed var(--leaf-border)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '2rem',
                  textAlign: 'center',
                  gap: '0.55rem',
                }}
              >
                {hasMapUrl ? (
                  <iframe
                    title="SK GLOBAL EXPORTS Mumbai Head Office Map"
                    src={company.googleMapsEmbedUrl}
                    width="100%"
                    height="220"
                    style={{ border: 0, borderRadius: 'var(--radius-card)' }}
                    loading="lazy"
                  />
                ) : (
                  <>
                    <MapPin size={26} color="var(--forest)" aria-hidden="true" />
                    <strong style={{ color: 'var(--ink)' }}>Google Maps Location Placeholder</strong>
                    <p style={{ fontSize: '0.88rem', maxWidth: '340px' }}>
                      Mumbai, Maharashtra, India — Exact Google Maps embed URL will appear here
                      once supplied in <code>src/data/company.js</code>.
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

const labelStyle = {
  display: 'block',
  fontSize: '0.85rem',
  fontWeight: 600,
  marginBottom: '0.32rem',
  color: 'var(--ink)',
};

const inputStyle = {
  width: '100%',
  minHeight: '44px',
  padding: '0.62rem 0.9rem',
  borderRadius: '10px',
  background: 'var(--cream)',
  border: '1px solid var(--leaf-border)',
  color: 'var(--ink)',
  fontSize: '0.94rem',
  fontFamily: 'inherit',
};

const errorStyle = {
  display: 'block',
  marginTop: '0.28rem',
  fontSize: '0.8rem',
  color: 'var(--danger)',
};
