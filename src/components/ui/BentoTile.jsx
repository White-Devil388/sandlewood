import { motion } from 'framer-motion';
import SafeImage from './SafeImage';
import SpotlightCard from '../reactbits/SpotlightCard';
import { useReducedMotion } from '../animations/useReducedMotion';
import styles from './BentoTile.module.css';

export default function BentoTile({
  variant = 'text',
  title,
  description,
  image,
  icon: Icon,
}) {
  const reduced = useReducedMotion();

  if (variant === 'image') {
    return (
      <motion.div
        whileHover={reduced ? undefined : { y: -3 }}
        whileTap={reduced ? undefined : { scale: 0.99 }}
        className={`${styles.tile} ${styles.imageTile}`}
      >
        <SafeImage
          src={image}
          alt={title}
          label={title}
          className={styles.image}
        />
        <div className={styles.scrim}>
          <span className={styles.imageCaption}>{title}</span>
        </div>
      </motion.div>
    );
  }

  return (
    <SpotlightCard className={styles.tile}>
      <motion.div
        whileHover={reduced ? undefined : { y: -3 }}
        whileTap={reduced ? undefined : { scale: 0.99 }}
        className={styles.textTile}
        style={{ border: 'none', boxShadow: 'none', background: 'transparent' }}
      >
        <div className={styles.textTop}>
          <h3 className={styles.title}>{title}</h3>
          {Icon && (
            <span className={styles.iconWrap} aria-hidden="true">
              <Icon size={17} />
            </span>
          )}
        </div>
        <p className={styles.desc}>{description}</p>
      </motion.div>
    </SpotlightCard>
  );
}
