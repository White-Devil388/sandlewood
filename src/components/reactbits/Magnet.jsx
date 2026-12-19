import { useRef, useState } from 'react';
import { useReducedMotion } from '../animations/useReducedMotion';
import { useMediaQuery } from '../../hooks/useMediaQuery';

export default function Magnet({
  children,
  strength = 0.22,
  className = '',
  style = {},
}) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const isTouch = useMediaQuery('(pointer: coarse)');
  const [pos, setPos] = useState({ x: 0, y: 0 });

  if (reduced || isTouch) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    setPos({
      x: (e.clientX - cx) * strength,
      y: (e.clientY - cy) * strength,
    });
  };

  const handleLeave = () => setPos({ x: 0, y: 0 });

  return (
    <div
      ref={ref}
      className={className}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        display: 'inline-block',
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
        transition: pos.x === 0 && pos.y === 0 ? 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)' : 'transform 0.08s linear',
        ...style,
      }}
    >
      {children}
    </div>
  );
}
