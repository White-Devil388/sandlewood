import { lazy, Suspense, useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import SplitText from '../animations/SplitText';
import ShinyText from '../reactbits/ShinyText';
import Button from '../ui/Button';

const Particles = lazy(() => import('../animations/Particles'));
import WhatsAppButton from '../ui/WhatsAppButton';
import SafeImage from '../ui/SafeImage';
import TornEdge from '../ui/TornEdge';
import { registerGsap } from '../../utils/gsapSetup';
import { useReducedMotion } from '../animations/useReducedMotion';
import styles from './HeroBanner.module.css';

export default function HeroBanner() {
  const reduced = useReducedMotion();
  const heroRef = useRef(null);
  const bgRef = useRef(null);

  useEffect(() => {
    if (reduced || !heroRef.current || !bgRef.current) return undefined;
    const { gsap } = registerGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgRef.current,
        { scale: 1.05 },
        { scale: 1, duration: 1.35, ease: 'power2.out' }
      );
      gsap.to(bgRef.current, {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, heroRef);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section ref={heroRef} className={styles.hero}>
      <div ref={bgRef} className={styles.bgWrap}>
        <SafeImage
          src="/images/hero-forest.jpg"
          alt="Lush misty Indian sandalwood forest canopy"
          label="SK GLOBAL EXPORTS Forest"
          className={styles.bgImg}
          loading="eager"
        />
      </div>
      <div className={styles.scrim} aria-hidden="true" />
      <Suspense fallback={null}>
        <Particles count={16} />
      </Suspense>

      <div className={`container ${styles.inner}`}>
        <span className={styles.topCaption}>
          <ShinyText>pure wood. pure oil. pure trust.</ShinyText>
        </span>

        <h1 className={styles.title}>
          <SplitText text="premium indian" />
          <br />
          <motion.span
            className="hero-underline"
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
          >
            sandalwood
          </motion.span>
        </h1>

        <motion.p
          className={styles.subTag}
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3 }}
        >
          from india to the world
        </motion.p>

        <motion.p
          className={styles.desc}
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.38 }}
        >
          Discover Indian Sandalwood products and essential oils for global buyers. Connect with SK
          GLOBAL EXPORTS for product details, packaging information and export enquiries.
        </motion.p>

        <motion.div
          className={styles.ctas}
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.45 }}
        >
          <Button variant="leaf" magnetic mobileFull to="/products">
            <span>explore our products</span>
            <ArrowRight size={17} className="arrowIcon" aria-hidden="true" />
          </Button>
          <WhatsAppButton
            mobileFull
            label="enquire on whatsapp"
            message="Hello SK GLOBAL EXPORTS, I would like to explore your Sandalwood and Agarwood export offerings."
          />
        </motion.div>
      </div>

      <div className={styles.tornBottom}>
        <TornEdge position="bottom" color="var(--cream)" variant={0} />
      </div>
    </section>
  );
}
