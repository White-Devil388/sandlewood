import { useEffect, useRef } from 'react';
import { registerGsap } from '../../utils/gsapSetup';
import { useReducedMotion } from '../animations/useReducedMotion';

const PATHS = [
  'M0,36 L48,20 L96,34 L152,16 L210,32 L268,18 L330,35 L392,14 L455,30 L520,18 L585,34 L650,15 L715,31 L780,19 L845,35 L910,16 L975,32 L1040,18 L1105,34 L1170,15 L1235,30 L1300,17 L1365,33 L1440,22 L1440,48 L0,48 Z',
  'M0,26 L56,38 L118,16 L176,34 L240,14 L305,32 L368,19 L435,36 L502,15 L568,31 L636,18 L704,35 L772,14 L840,30 L908,19 L976,36 L1044,17 L1112,33 L1180,16 L1248,34 L1316,18 L1382,32 L1440,20 L1440,48 L0,48 Z',
  'M0,32 L64,15 L128,35 L195,18 L260,31 L326,14 L394,34 L460,20 L528,36 L596,15 L664,31 L732,17 L800,35 L868,14 L936,32 L1004,18 L1072,36 L1140,16 L1208,33 L1276,17 L1344,34 L1440,21 L1440,48 L0,48 Z',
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
        viewBox="0 0 1440 48"
        preserveAspectRatio="none"
        style={{ width: '100%', height: 'clamp(22px, 3vw, 38px)', display: 'block' }}
      >
        <path d={path} fill={color} />
      </svg>
    </div>
  );
}
