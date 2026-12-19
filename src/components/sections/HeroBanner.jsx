import { useEffect, useRef } from 'react';
import TornEdge from '../ui/TornEdge';
import { useReducedMotion } from '../animations/useReducedMotion';
import styles from './HeroBanner.module.css';

export default function HeroBanner() {
  const reduced = useReducedMotion();
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (reduced) {
      video.pause();
    } else {
      video.play().catch(() => {});
    }
  }, [reduced]);

  return (
    <section className={styles.hero} aria-label="SK GLOBAL EXPORTS showcase video">
      <h1 className="sr-only">SK GLOBAL EXPORTS — Premium Indian Sandalwood</h1>

      <div className={styles.bgWrap}>
        <video
          ref={videoRef}
          className={styles.video}
          src="/videos/hero-precious-woods.mp4"
          poster="/images/hero-forest.jpg"
          autoPlay={!reduced}
          muted
          loop
          playsInline
          preload="auto"
        />
      </div>

      <div className={styles.topScrim} aria-hidden="true" />

      <div className={styles.tornBottom}>
        <TornEdge position="bottom" color="var(--cream)" variant={0} />
      </div>
    </section>
  );
}
