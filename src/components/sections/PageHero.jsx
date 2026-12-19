import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import SafeImage from '../ui/SafeImage';
import TornEdge from '../ui/TornEdge';
import SplitText from '../animations/SplitText';
import ShinyText from '../reactbits/ShinyText';
import { registerGsap } from '../../utils/gsapSetup';
import { useReducedMotion } from '../animations/useReducedMotion';
import styles from './PageHero.module.css';

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  alt,
  variant = 1,
}) {
  const reduced = useReducedMotion();
  const sectionRef = useRef(null);
  const bgRef = useRef(null);

  useEffect(() => {
    if (reduced || !sectionRef.current || !bgRef.current) return undefined;
    const { gsap } = registerGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgRef.current,
        { scale: 1.05 },
        {
          scale: 1,
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section ref={sectionRef} className={styles.hero}>
      <div ref={bgRef} style={{ position: 'absolute', inset: 0 }}>
        <SafeImage src={image} alt={alt} className={styles.bg} loading="eager" />
      </div>
      <div className={styles.scrim} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        {eyebrow && (
          <span className={styles.eyebrow}>
            <ShinyText>{eyebrow}</ShinyText>
          </span>
        )}
        <h1 className={styles.title}>
          <SplitText text={title} />
        </h1>
        {subtitle && (
          <motion.p
            className={styles.subtitle}
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22 }}
          >
            {subtitle}
          </motion.p>
        )}
      </div>

      <div className={styles.torn}>
        <TornEdge position="bottom" color="var(--cream)" variant={variant} />
      </div>
    </section>
  );
}
