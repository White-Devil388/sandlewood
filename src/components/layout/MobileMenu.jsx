import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import BrandLogo from '../ui/BrandLogo';
import Button from '../ui/Button';
import WhatsAppButton from '../ui/WhatsAppButton';
import LanguageSwitcher from '../ui/LanguageSwitcher';
import { useLockBody } from '../../hooks/useLockBody';
import { useReducedMotion } from '../animations/useReducedMotion';
import { navItems, productDropdownItems } from './Navbar';
import styles from './MobileMenu.module.css';

export default function MobileMenu({ open, onClose }) {
  const reduced = useReducedMotion();
  useLockBody(open);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className={styles.overlay}
          initial={reduced ? false : { opacity: 0, x: '100%' }}
          animate={{ opacity: 1, x: 0 }}
          exit={reduced ? undefined : { opacity: 0, x: '100%' }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          <div className={styles.top}>
            <BrandLogo size={34} compact tone="light" />
            <button
              type="button"
              className={styles.closeBtn}
              onClick={onClose}
              aria-label="Close navigation menu"
            >
              <X size={20} />
            </button>
          </div>

          <nav className={styles.links} aria-label="Mobile navigation">
            {navItems.map((item, idx) => (
              <motion.div
                key={item.to}
                initial={reduced ? false : { opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: reduced ? 0 : 0.04 + idx * 0.04 }}
              >
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => {
                    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
                    onClose();
                  }}
                  className={({ isActive }) =>
                    `${styles.link} ${isActive ? styles.active : ''}`
                  }
                >
                  <span>{item.label}</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </NavLink>
                {item.hasDropdown && (
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      paddingLeft: '1rem',
                      gap: '0.2rem',
                      marginBottom: '0.35rem',
                    }}
                  >
                    {productDropdownItems.map((sub) => (
                      <NavLink
                        key={sub.label}
                        to={sub.to}
                        onClick={() => {
                          window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
                          onClose();
                        }}
                        style={{
                          padding: '0.45rem 0.5rem',
                          fontSize: '0.95rem',
                          color: 'var(--leaf)',
                        }}
                      >
                        ↳ {sub.label}
                      </NavLink>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </nav>

          <div className={styles.footerActions}>
            <LanguageSwitcher variant="mobile" />
            <WhatsAppButton
              label="enquire on whatsapp"
              full
              message="Hello SK GLOBAL EXPORTS, I would like to discuss Sandalwood / Agarwood export enquiries."
            />
            <Button variant="leaf" to="/contact" full onClick={onClose}>
              <span>submit export enquiry</span>
              <ArrowRight size={17} className="arrowIcon" aria-hidden="true" />
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
