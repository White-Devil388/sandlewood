import { useCallback, useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Menu } from 'lucide-react';
import BrandLogo from '../ui/BrandLogo';
import Button from '../ui/Button';
import WhatsAppButton from '../ui/WhatsAppButton';
import LanguageSwitcher from '../ui/LanguageSwitcher';
import MobileMenu from './MobileMenu';
import { useReducedMotion } from '../animations/useReducedMotion';
import styles from './Navbar.module.css';

export const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/products', label: 'Products', hasDropdown: true },
  { to: '/plantation', label: 'Plantation' },
  { to: '/quality-export', label: 'Quality & Export' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
];

export const productDropdownItems = [
  {
    to: '/products?division=red-sandalwood',
    label: 'Red Sandalwood',
    botanical: 'Pterocarpus santalinus',
    image: '/images/red-sandalwood-logs.jpg',
  },
  {
    to: '/products?division=white-sandalwood',
    label: 'White Sandalwood',
    botanical: 'Santalum album',
    image: '/images/white-sandalwood-oil.jpg',
  },
  {
    to: '/products?division=oud',
    label: 'Agarwood / Oud',
    botanical: 'Aquilaria malaccensis',
    image: '/images/agarwood-oud-chips.jpg',
  },
];

export default function Navbar() {
  const reduced = useReducedMotion();
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  const hasPhotoHero = navItems.some((item) => item.to === pathname);
  const overDarkHero = hasPhotoHero && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setProductsOpen(false);
  }, [pathname]);

  const openMobileMenu = useCallback(() => setMobileOpen(true), []);
  const closeMobileMenu = useCallback(() => setMobileOpen(false), []);
  const handleNavClick = useCallback(() => {
    setProductsOpen(false);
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
            {navItems.map((item) => {
              if (item.hasDropdown) {
                return (
                  <div
                    key={item.to}
                    className={styles.navItemWrap}
                    onMouseEnter={() => setProductsOpen(true)}
                    onMouseLeave={() => setProductsOpen(false)}
                    onFocus={() => setProductsOpen(true)}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget)) {
                        setProductsOpen(false);
                      }
                    }}
                  >
                    <NavLink
                      to={item.to}
                      onClick={handleNavClick}
                      className={({ isActive }) =>
                        `${styles.link} ${
                          overDarkHero ? styles.linkOnHero : styles.linkOnPaper
                        } ${isActive ? styles.active : ''}`
                      }
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}
                      aria-expanded={productsOpen}
                    >
                      {({ isActive }) => (
                        <>
                          <span>{item.label}</span>
                          <ChevronDown
                            size={14}
                            aria-hidden="true"
                            style={{
                              transform: productsOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                              transition: 'transform 0.2s ease',
                            }}
                          />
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

                    <AnimatePresence>
                      {productsOpen && (
                        <div className={styles.dropdownHost}>
                          <motion.div
                            className={styles.dropdown}
                            initial={reduced ? false : { opacity: 0, y: -8, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={reduced ? undefined : { opacity: 0, y: -8, scale: 0.98 }}
                            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                            role="menu"
                            aria-label="Product divisions"
                          >
                            <div className={styles.dropdownHeader}>
                              <span className={styles.dropdownEyebrow}>
                                Explore Our Product Divisions
                              </span>
                              <Link
                                to="/products"
                                className={styles.dropdownAllLink}
                                onClick={handleNavClick}
                              >
                                view all products
                              </Link>
                            </div>

                            <div className={styles.dropdownGrid}>
                              {productDropdownItems.map((sub) => (
                                <Link
                                  key={sub.label}
                                  to={sub.to}
                                  role="menuitem"
                                  className={styles.dropdownLink}
                                  onClick={handleNavClick}
                                >
                                  <img
                                    src={sub.image}
                                    alt={sub.label}
                                    className={styles.dropdownThumb}
                                  />
                                  <span className={styles.dropdownTitle}>{sub.label}</span>
                                  <span className={styles.dropdownSub}>{sub.botanical}</span>
                                  <span className={styles.dropdownCta}>
                                    view products
                                    <ArrowRight size={13} aria-hidden="true" />
                                  </span>
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        </div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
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
              );
            })}
          </nav>

          <div className={styles.actions}>
            <LanguageSwitcher tone={overDarkHero ? 'light' : 'dark'} />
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
