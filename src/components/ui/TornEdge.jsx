import { useEffect, useRef } from 'react';
import { registerGsap } from '../../utils/gsapSetup';
import { useReducedMotion } from '../animations/useReducedMotion';

const PATHS = [
  'M0,34 C160,6 320,58 480,30 C640,4 800,56 960,28 C1120,6 1280,54 1440,26 L1440,60 L0,60 Z',
  'M0,26 C180,58 360,6 540,34 C720,56 900,8 1080,32 C1260,54 1360,18 1440,30 L1440,60 L0,60 Z',
  'M0,38 C200,10 380,56 600,26 C820,4 1020,58 1240,28 C1340,16 1400,22 1440,32 L1440,60 L0,60 Z',
];

export default function TornEdge({
  position = 'bottom',
  color = 'var(--cream)',
  variant = 0,
  flip = false,
  animate = true,
  className = '',
  style = {},
}) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const path = PATHS[variant % PATHS.length];
  const isTop = position === 'top';

  useEffect(() => {
    if (!animate || reduced || !ref.current) return undefined;
    const { gsap } = registerGsap();
    const ctx = gsap.context(() => {
      gsap.from(ref.current, {
        y: isTop ? -10 : 10,
        opacity: 0.75,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 95%',
          once: true,
        },
      });
    }, ref);
    return () => ctx.revert();
  }, [animate, reduced, isTop]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={className}
      style={{
        width: '100%',
        lineHeight: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        transform: `${isTop ? 'scaleY(-1)' : ''} ${flip ? 'scaleX(-1)' : ''}`.trim() || undefined,
        ...style,
      }}
    >
      <svg
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        style={{ width: '100%', height: 'clamp(28px, 3.6vw, 48px)', display: 'block' }}
      >
        <path d={path} fill={color} />
      </svg>
    </div>
  );
}
