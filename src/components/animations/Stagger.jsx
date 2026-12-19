import { useEffect, useRef } from 'react';
import { registerGsap } from '../../utils/gsapSetup';
import { useReducedMotion } from './useReducedMotion';

export default function Stagger({
  children,
  stagger = 0.08,
  y = 22,
  className = '',
  style = {},
}) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !ref.current) return undefined;
    const { gsap } = registerGsap();
    const ctx = gsap.context(() => {
      const items = ref.current.children;
      if (!items || items.length === 0) return;
      gsap.from(items, {
        y,
        opacity: 0,
        duration: 0.55,
        stagger,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 85%',
          once: true,
        },
      });
    }, ref);
    return () => ctx.revert();
  }, [reduced, stagger, y]);

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}
