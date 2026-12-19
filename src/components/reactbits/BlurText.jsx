import { motion } from 'framer-motion';
import { useReducedMotion } from '../animations/useReducedMotion';

export default function BlurText({
  text,
  delay = 0,
  className = '',
  as = 'span',
}) {
  const reduced = useReducedMotion();
  const words = String(text).split(' ');

  if (reduced) {
    const Plain = as;
    return <Plain className={className}>{text}</Plain>;
  }

  return (
    <span className={className} style={{ display: 'inline-block' }}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          style={{
            display: 'inline-block',
            marginRight: idx < words.length - 1 ? '0.26em' : 0,
          }}
          initial={{ filter: 'blur(8px)', opacity: 0, y: 12 }}
          whileInView={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.55,
            delay: delay + idx * 0.05,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}
