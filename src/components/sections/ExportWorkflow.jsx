import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import SpotlightCard from '../reactbits/SpotlightCard';
import { exportSteps } from '../../data/exportSteps';
import { registerGsap } from '../../utils/gsapSetup';
import { useReducedMotion } from '../animations/useReducedMotion';

export default function ExportWorkflow({ compact = false }) {
  const reduced = useReducedMotion();
  const listRef = useRef(null);

  useEffect(() => {
    if (reduced || !listRef.current) return undefined;
    const { gsap } = registerGsap();
    const ctx = gsap.context(() => {
      gsap.from('.export-step-card', {
        y: 22,
        opacity: 0,
        duration: 0.52,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: listRef.current,
          start: 'top 84%',
          once: true,
        },
      });
    }, listRef);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section className={compact ? 'section-tight' : 'section'}>
      <div className="container">
        <SectionHeading
          eyebrow="Export Workflow"
          title="Quality & Export"
          highlight="Process"
          intro="A clear, step-based process from buyer enquiry and specification confirmation to export coordination."
          align="center"
        />

        <div
          ref={listRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 215px), 1fr))',
            gap: '1.15rem',
            position: 'relative',
          }}
        >
          {exportSteps.map((item) => (
            <motion.div
              key={item.step}
              className="export-step-card"
              whileHover={reduced ? undefined : { y: -4 }}
              transition={{ duration: 0.22 }}
              style={{ height: '100%' }}
            >
              <SpotlightCard
                style={{
                  padding: '1.35rem',
                  borderRadius: 'var(--radius-card)',
                  background: 'var(--paper)',
                  border: '1px solid var(--leaf-border)',
                  boxShadow: 'var(--card-shadow)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.55rem',
                  height: '100%',
                }}
              >
                <span
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    background: 'var(--leaf)',
                    color: 'var(--forest-ink)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                    fontSize: '0.88rem',
                    border: '1px dashed var(--forest)',
                  }}
                >
                  {item.step}
                </span>
                <h3 style={{ fontSize: '1.2rem', marginTop: '0.35rem' }}>{item.title}</h3>
                <p style={{ fontSize: '0.88rem' }}>{item.description}</p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
