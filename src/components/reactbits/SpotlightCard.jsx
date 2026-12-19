import { useRef } from 'react';
import { useReducedMotion } from '../animations/useReducedMotion';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import './SpotlightCard.css';

export default function SpotlightCard({ children, className = '', style = {} }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const isTouch = useMediaQuery('(pointer: coarse)');

  const handleMove = (e) => {
    if (reduced || isTouch || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    ref.current.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
    ref.current.style.setProperty('--spot-opacity', '1');
  };

  const handleLeave = () => {
    if (!ref.current) return;
    ref.current.style.setProperty('--spot-opacity', '0');
  };

  return (
    <div
      ref={ref}
      className={`spotlightCard ${className}`}
      style={style}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <div className="spotlightContent">{children}</div>
    </div>
  );
}
