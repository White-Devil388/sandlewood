import { useCallback, useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Menu } from 'lucide-react';
import BrandLogo from '../ui/BrandLogo';
import Button from '../ui/Button';
import WhatsAppButton from '../ui/WhatsAppButton';
import MobileMenu from './MobileMenu';
import { useReducedMotion } from '../animations/useReducedMotion';
import styles from './Navbar.module.css';

export const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/products', label: 'Products' },
  { to: '/plantation', label: 'Plantation' },
  { to: '/quality-export', label: 'Quality & Export' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const reduced = useReducedMotion();
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const hasPhotoHero = navItems.some((item) => item.to === pathname);
  const overDarkHero = hasPhotoHero && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openMobileMenu = useCallback(() => setMobileOpen(true), []);
  const closeMobileMenu = useCallback(() => setMobileOpen(false), []);
  const handleNavClick = useCallback(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  return (
    <>
      <header
        className={`${styles.header} ${
          overDarkHero ? styles.headerLightHero : styles.scrolled
        }`}
      >
        <div className={`container ${styles.inner}`}>
          <Link to="/" aria-label="SK GLOBAL EXPORTS Home">
            <BrandLogo size={38} tone={overDarkHero ? 'light' : 'dark'} />
          </Link>

          <nav className={styles.nav} aria-label="Main navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={handleNavClick}
                className={({ isActive }) =>
                  `${styles.link} ${
                    overDarkHero ? styles.linkOnHero : styles.linkOnPaper
                  } ${isActive ? styles.active : ''}`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId={reduced ? undefined : 'nav-active-bar'}
                        className={styles.activeBar}
                        transition={{ duration: 0.24 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className={styles.actions}>
            <WhatsAppButton
              size="sm"
              label="whatsapp"
              message="Hello SK GLOBAL EXPORTS, I would like to discuss a product export enquiry."
            />
            <Button variant="primary" size="sm" to="/contact">
              <span>enquire now</span>
              <ArrowRight size={15} className="arrowIcon" aria-hidden="true" />
            </Button>
          </div>

          <button
            type="button"
            className={styles.menuBtn}
            onClick={openMobileMenu}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
          >
            <Menu size={22} />
          </button>
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={closeMobileMenu} />
    </>
  );
}
