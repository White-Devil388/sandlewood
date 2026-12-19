import { useCallback, useMemo, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Sprout, MapPin, CheckCircle2 } from 'lucide-react';
import PageHero from '../components/sections/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import SafeImage from '../components/ui/SafeImage';
import Button from '../components/ui/Button';
import WhatsAppButton from '../components/ui/WhatsAppButton';
import TornEdge from '../components/ui/TornEdge';
import SpotlightCard from '../components/reactbits/SpotlightCard';
import FadeUp from '../components/animations/FadeUp';
import {
  plantationLocations,
  plantationServices,
  cultivationJourney,
} from '../data/sourcing';
import { validateFarmTourForm } from '../utils/validators';
import { useReducedMotion } from '../components/animations/useReducedMotion';

export default function Plantation() {
  const reduced = useReducedMotion();
  const [activeLoc, setActiveLoc] = useState(plantationLocations[0].id);
  const [tourForm, setTourForm] = useState({
    name: '',
    company: '',
    phoneOrEmail: '',
    preferredDate: '',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const selectedLocation = useMemo(
    () => plantationLocations.find((l) => l.id === activeLoc) || plantationLocations[0],
    [activeLoc]
  );

  const formCardRef = useRef(null);

  const handleTourSubmit = useCallback(
    (e) => {
      e.preventDefault();
      const errs = validateFarmTourForm(tourForm);
      setErrors(errs);
      if (Object.keys(errs).length > 0) return;
      console.log('Kolhapur Farm Tour Request (frontend-only):', tourForm);
      setSubmitted(true);
      formCardRef.current?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest' });
    },
    [tourForm, reduced]
  );

  return (
    <>
      <Helmet>
        <title>Plantation &amp; Cultivation | SK GLOBAL EXPORTS</title>
        <meta
          name="description"
          content="Sandalwood and Agarwood plantations in Kolhapur, Maharashtra and partner farms across South & North-East India."
        />
      </Helmet>

      <PageHero
        eyebrow="Cultivation & Sourcing"
        title="sandalwood & agarwood plantations"
        subtitle="Own plantations in Kolhapur, Maharashtra and partner farms across Karnataka, Tamil Nadu, Assam, Arunachal Pradesh, and North-East India."
        image="/images/plantation-kolhapur.jpg"
        alt="Kolhapur Sandalwood plantation estate"
        variant={2}
      />

      {/* Growing sapling SVG overview */}
      <section className="section-paper" style={{ paddingBlock: '3.5rem', position: 'relative' }}>
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center' }}>
            <div>
              <span className="eyebrow">Cultivation &amp; Sourcing</span>
              <h2 style={{ marginTop: '0.5rem', marginBottom: '0.9rem', textTransform: 'uppercase' }}>
                Nursery, Care &amp; Inoculation
              </h2>
              <p style={{ marginBottom: '1rem' }}>
                From our own plantations in Kolhapur, Maharashtra to partner farms across Karnataka,
                Tamil Nadu, Assam, Arunachal Pradesh, and North-East India, we support nursery
                sapling supply, scientific cultivation, and Agarwood fungal inoculation guidance.
              </p>
              <p style={{ fontSize: '0.88rem', color: 'var(--forest)' }}>
                Note: Mumbai serves strictly as our Head Office for export &amp; buyer coordination.
              </p>
            </div>

            <div
              ref={formCardRef}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '2rem',
                borderRadius: 'var(--radius-card)',
                background: 'var(--cream)',
                border: '1px solid var(--leaf-border)',
              }}
            >
              <svg width="200" height="200" viewBox="0 0 180 180" fill="none" aria-hidden="true">
                <motion.path
                  d="M90 155V62"
                  stroke="#2F5D3E"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={reduced ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.05, ease: 'easeOut' }}
                />
                <motion.path
                  d="M90 112C68 106 54 90 54 68C74 70 86 84 90 112Z"
                  stroke="#2F5D3E"
                  strokeWidth="2.2"
                  fill="rgba(184, 219, 112, 0.45)"
                  initial={reduced ? false : { pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.85, delay: 0.3 }}
                />
                <motion.path
                  d="M90 96C112 90 126 74 126 52C106 54 94 68 90 96Z"
                  stroke="#2F5D3E"
                  strokeWidth="2.2"
                  fill="rgba(184, 219, 112, 0.45)"
                  initial={reduced ? false : { pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.85, delay: 0.5 }}
                />
                <motion.path
                  d="M90 62C78 44 82 26 90 18C98 26 102 44 90 62Z"
                  stroke="#2F5D3E"
                  strokeWidth="2.2"
                  fill="rgba(184, 219, 112, 0.65)"
                  initial={reduced ? false : { pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.7 }}
                />
                <path d="M44 156H136" stroke="#9CC45B" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>
          </div>
        </div>
        <div style={{ position: 'absolute', bottom: -1, left: 0, right: 0 }}>
          <TornEdge position="bottom" color="var(--cream)" variant={0} />
        </div>
      </section>

      {/* Plantation Showcase Tabs */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Plantation Network"
            title="LOCATIONS & PARTNER FARMS"
            align="center"
          />

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '0.55rem',
              marginBottom: '2rem',
            }}
          >
            {plantationLocations.map((loc) => {
              const active = activeLoc === loc.id;
              return (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => setActiveLoc(loc.id)}
                  style={{
                    minHeight: '42px',
                    padding: '0.48rem 1.15rem',
                    borderRadius: 'var(--radius-pill)',
                    fontWeight: 600,
                    fontSize: '0.88rem',
                    background: active ? 'var(--forest)' : 'var(--leaf)',
                    color: active ? 'var(--on-forest)' : 'var(--forest-ink)',
                  }}
                >
                  {loc.name}
                </button>
              );
            })}
          </div>

          <div
            className="grid-2"
            style={{
              alignItems: 'center',
              padding: 'clamp(1.25rem, 3vw, 2rem)',
              borderRadius: 'var(--radius-card)',
              background: 'var(--paper)',
              border: '1px solid var(--leaf-border)',
              boxShadow: 'var(--card-shadow)',
            }}
          >
            <div style={{ borderRadius: 'var(--radius-card)', overflow: 'hidden' }}>
              <SafeImage
                src={selectedLocation.image}
                alt={selectedLocation.name}
                label={selectedLocation.name}
                style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover' }}
              />
            </div>

            <div>
              <span className="eyebrow">{selectedLocation.role}</span>
              <h3 style={{ fontSize: '1.85rem', marginTop: '0.45rem', marginBottom: '0.35rem' }}>
                {selectedLocation.name}
              </h3>
              <p style={{ color: 'var(--sandalwood)', fontSize: '0.92rem', fontWeight: 600, marginBottom: '0.9rem' }}>
                Focus: {selectedLocation.species}
              </p>
              <p>{selectedLocation.description}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Plantation Services */}
      <section className="section section-paper">
        <div className="container">
          <SectionHeading
            eyebrow="Division C"
            title="PLANTATION SERVICES"
            align="center"
          />

          <div className="grid-2">
            {plantationServices.map((srv, idx) => (
              <FadeUp key={srv.id} delay={idx * 0.05}>
                <SpotlightCard
                  style={{
                    padding: '1.65rem',
                    borderRadius: 'var(--radius-card)',
                    background: 'var(--cream)',
                    border: '1px solid var(--leaf-border)',
                    height: '100%',
                  }}
                >
                  <Sprout size={22} color="var(--forest)" aria-hidden="true" />
                  <h3 style={{ marginTop: '0.7rem', marginBottom: '0.45rem' }}>{srv.title}</h3>
                  <p style={{ fontSize: '0.92rem' }}>{srv.description}</p>
                </SpotlightCard>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Cultivation Journey */}
      <section className="section-forest" style={{ position: 'relative' }}>
        <TornEdge position="top" color="var(--paper)" variant={1} />
        <div className="container" style={{ paddingBlock: 'clamp(2.5rem, 4.5vw, 3.75rem)' }}>
          <SectionHeading
            eyebrow="Cultivation Journey"
            title="NURSERY TO HARVEST"
            align="center"
          />
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))',
              gap: '1rem',
            }}
          >
            {cultivationJourney.map((stage) => (
              <div
                key={stage.step}
                style={{
                  padding: '1.35rem',
                  borderRadius: 'var(--radius-card)',
                  background: 'var(--paper)',
                  border: '1px solid var(--leaf-border)',
                  color: 'var(--ink)',
                }}
              >
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.55rem', color: 'var(--forest)', fontWeight: 700 }}>
                  {stage.step}
                </span>
                <h3 style={{ fontSize: '1.15rem', marginBlock: '0.35rem', color: 'var(--ink)' }}>{stage.title}</h3>
                <p style={{ fontSize: '0.86rem', color: 'var(--ink-muted)' }}>{stage.detail}</p>
              </div>
            ))}
          </div>
        </div>
        <TornEdge position="bottom" color="var(--cream)" variant={2} />
      </section>

      {/* Guided Farm Tour Booking Form (Kolhapur) */}
      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start' }}>
            <div>
              <span className="eyebrow">Kolhapur, Maharashtra</span>
              <h2 style={{ marginTop: '0.5rem', marginBottom: '0.8rem', textTransform: 'uppercase' }}>
                Book a Guided Farm Tour
              </h2>
              <p style={{ marginBottom: '1.15rem' }}>
                International buyers and agricultural partners can request a guided visit to our
                Kolhapur plantation to observe nursery saplings and scientific cultivation practices.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', color: 'var(--ink)', marginBottom: '1.35rem' }}>
                <MapPin size={18} color="var(--forest)" aria-hidden="true" />
                <span>Kolhapur Plantation Site, Maharashtra, India</span>
              </div>
              <WhatsAppButton
                label="book farm tour via whatsapp"
                message="Hello SK GLOBAL EXPORTS, I would like to schedule a guided farm tour at your Kolhapur plantation."
              />
            </div>

            <div
              ref={formCardRef}
              style={{
                padding: '1.85rem',
                borderRadius: 'var(--radius-card)',
                background: 'var(--paper)',
                border: '1px solid var(--leaf-border)',
                boxShadow: 'var(--card-shadow)',
              }}
            >
              {submitted ? (
                <div style={{ textAlign: 'center', paddingBlock: '1.5rem' }}>
                  <CheckCircle2 size={36} color="var(--forest)" style={{ marginInline: 'auto', marginBottom: '0.75rem' }} />
                  <h3 style={{ marginBottom: '0.5rem' }}>Tour Request Logged Locally</h3>
                  <p style={{ fontSize: '0.92rem', marginBottom: '1.25rem' }}>
                    This frontend preview has recorded your request locally. Please connect via
                    WhatsApp to confirm your visit date with our team.
                  </p>
                  <Button variant="primary" onClick={() => setSubmitted(false)}>
                    submit another request
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleTourSubmit} noValidate style={{ display: 'grid', gap: '0.95rem' }}>
                  <div>
                    <label htmlFor="tour-name" style={labelStyle}>
                      Full Name *
                    </label>
                    <input
                      id="tour-name"
                      type="text"
                      value={tourForm.name}
                      onChange={(e) => setTourForm({ ...tourForm, name: e.target.value })}
                      style={inputStyle}
                      placeholder="Your name"
                    />
                    {errors.name && <span style={errorStyle}>{errors.name}</span>}
                  </div>

                  <div>
                    <label htmlFor="tour-contact" style={labelStyle}>
                      Phone / WhatsApp or Email *
                    </label>
                    <input
                      id="tour-contact"
                      type="text"
                      value={tourForm.phoneOrEmail}
                      onChange={(e) => setTourForm({ ...tourForm, phoneOrEmail: e.target.value })}
                      style={inputStyle}
                      placeholder="Phone number or email"
                    />
                    {errors.phoneOrEmail && <span style={errorStyle}>{errors.phoneOrEmail}</span>}
                  </div>

                  <div>
                    <label htmlFor="tour-date" style={labelStyle}>
                      Preferred Visit Date *
                    </label>
                    <input
                      id="tour-date"
                      type="date"
                      value={tourForm.preferredDate}
                      onChange={(e) => setTourForm({ ...tourForm, preferredDate: e.target.value })}
                      style={inputStyle}
                    />
                    {errors.preferredDate && <span style={errorStyle}>{errors.preferredDate}</span>}
                  </div>

                  <div>
                    <label htmlFor="tour-notes" style={labelStyle}>
                      Notes (Optional)
                    </label>
                    <textarea
                      id="tour-notes"
                      rows={3}
                      value={tourForm.notes}
                      onChange={(e) => setTourForm({ ...tourForm, notes: e.target.value })}
                      style={inputStyle}
                      placeholder="Species or topics of interest"
                    />
                  </div>

                  <Button variant="primary" type="submit">
                    request farm tour
                  </Button>
                </form>
              )}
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
