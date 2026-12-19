import { motion } from 'framer-motion';
import TornEdge from '../ui/TornEdge';
import SplitText from '../animations/SplitText';
import ShinyText from '../reactbits/ShinyText';
import { useReducedMotion } from '../animations/useReducedMotion';
import styles from './PageHero.module.css';

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  variant = 1,
}) {
  const reduced = useReducedMotion();

  return (
    <section className={styles.hero}>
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
            transition={{ duration: 0.45, delay: 0.2 }}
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
