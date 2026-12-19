import { Link } from 'react-router-dom';
import Magnet from '../reactbits/Magnet';
import styles from './Button.module.css';

export default function Button({
  variant = 'primary',
  size = 'md',
  full = false,
  mobileFull = false,
  magnetic = false,
  to,
  href,
  target,
  rel,
  className = '',
  children,
  ...props
}) {
  const classes = [
    styles.btn,
    styles[variant] || styles.primary,
    size === 'sm' ? styles.sm : '',
    full ? styles.full : '',
    mobileFull ? styles.mobileFull : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = to ? (
    <Link to={to} className={classes} {...props}>
      {children}
    </Link>
  ) : href ? (
    <a
      href={href}
      target={target}
      rel={target === '_blank' ? rel || 'noopener noreferrer' : rel}
      className={classes}
      {...props}
    >
      {children}
    </a>
  ) : (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );

  if (magnetic && !full) {
    return <Magnet strength={0.18}>{content}</Magnet>;
  }

  return content;
}
