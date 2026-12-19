import { Link } from 'react-router-dom';
import BrandLogo from '../ui/BrandLogo';
import SafeImage from '../ui/SafeImage';
import TornEdge from '../ui/TornEdge';
import { company } from '../../data/company';
import { navItems } from './Navbar';
import styles from './Footer.module.css';

const featuredLinks = [
  { label: 'Red Sandalwood Logs', to: '/products?category=sandalwood' },
  { label: 'White Sandalwood Logs', to: '/products?category=sandalwood' },
  { label: 'White Sandalwood Essential Oil', to: '/products?category=essential-oils' },
  { label: 'Agarwood Oud Chips / Resin', to: '/products?category=agarwood' },
  { label: 'Agarwood Oud Oil', to: '/products?category=essential-oils' },
  { label: 'Plantation Services', to: '/plantation' },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const socialEntries = Object.entries(company.socialLinks || {}).filter(
    ([, url]) => Boolean(url && !url.includes('Insert'))
  );

  return (
    <>
      <div className={styles.landscapeStrip}>
        <div className={styles.trioGrid}>
          <div className={styles.trioPanel}>
            <SafeImage
              src="/images/red-sandalwood-logs.jpg"
              alt="Red Sandalwood heartwood logs"
              className={styles.landscapeImg}
            />
            <span className={styles.trioLabel}>Red Sandalwood</span>
          </div>
          <div className={styles.trioPanel}>
            <SafeImage
              src="/images/white-sandalwood-logs.jpg"
              alt="White Sandalwood heartwood logs"
              className={styles.landscapeImg}
            />
            <span className={styles.trioLabel}>White Sandalwood</span>
          </div>
          <div className={styles.trioPanel}>
            <SafeImage
              src="/images/agarwood-oud-chips.jpg"
              alt="Agarwood Oud resin chips"
              className={styles.landscapeImg}
            />
            <span className={styles.trioLabel}>Agarwood / Oud</span>
          </div>
        </div>
        <div className={styles.landscapeFade} aria-hidden="true" />
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 3 }}>
          <TornEdge position="bottom" color="var(--forest-deep)" variant={2} />
        </div>
      </div>

      <footer className={styles.footer}>
        <div className="container">
          <div className={styles.grid}>
            <div>
              <Link to="/" aria-label="SK GLOBAL EXPORTS Home">
                <BrandLogo size={40} tone="light" />
              </Link>
              <p className={styles.brandText}>
                {company.fullTagline}. Indian Sandalwood, Essential Oils, Agarwood / Oud, and
                plantation services for international B2B buyers.
              </p>
            </div>

            <div>
              <h3 className={styles.colTitle}>Navigation</h3>
              <ul className={styles.list}>
                {navItems.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className={styles.link}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className={styles.colTitle}>Offerings</h3>
              <ul className={styles.list}>
                {featuredLinks.map((item) => (
                  <li key={item.label}>
                    <Link to={item.to} className={styles.link}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className={styles.colTitle}>Head Office</h3>
              <div className={styles.list}>
                <div className={styles.contactItem}>
                  <span className={styles.contactLabel}>{company.headOfficeLabel}</span>
                  {company.headOfficeAddress}
                </div>
                <div className={styles.contactItem}>
                  <span className={styles.contactLabel}>WhatsApp / Phone</span>
                  {company.whatsappNumber}
                </div>
                <div className={styles.contactItem}>
                  <span className={styles.contactLabel}>Email</span>
                  {company.email}
                </div>
                {socialEntries.length > 0 && (
                  <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.4rem' }}>
                    {socialEntries.map(([platform, url]) => (
                      <a
                        key={platform}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.link}
                        style={{ textTransform: 'capitalize' }}
                      >
                        {platform}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className={styles.bottom}>
            <span>© {year} {company.name}. All rights reserved.</span>
            <span>Pure Wood. Pure Oil. Pure Trust.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
