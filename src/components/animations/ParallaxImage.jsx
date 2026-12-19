import { useEffect, useRef } from 'react';
import { registerGsap } from '../../utils/gsapSetup';
import { useReducedMotion } from './useReducedMotion';

export default function ParallaxImage({
  children,
  yPercent = 10,
  className = '',
  style = {},
}) {
  const wrapRef = useRef(null);
  const innerRef = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !wrapRef.current || !innerRef.current) return undefined;
    const { gsap } = registerGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        innerRef.current,
        { yPercent: -yPercent / 2, scale: 1.06 },
        {
          yPercent: yPercent / 2,
          scale: 1.06,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, wrapRef);
    return () => ctx.revert();
  }, [reduced, yPercent]);

  return (
    <div
      ref={wrapRef}
      className={className}
      style={{ overflow: 'hidden', position: 'relative', ...style }}
    >
      <div ref={innerRef} style={{ width: '100%', height: '100%' }}>
        {children}
      </div>
    </div>
  );
}
