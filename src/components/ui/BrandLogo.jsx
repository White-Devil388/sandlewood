import styles from './BrandLogo.module.css';

export default function BrandLogo({
  size = 40,
  showWordmark = true,
  compact = false,
  tone = 'dark',
}) {
  const isLight = tone === 'light';
  const wordColor = isLight ? 'var(--on-forest)' : 'var(--forest-deep)';
  const accentColor = isLight ? 'var(--leaf)' : 'var(--forest)';
  const subColor = isLight ? 'var(--on-forest-muted)' : 'var(--ink-muted)';

  return (
    <span className={`${styles.logo} ${compact ? styles.compact : ''}`}>
      <img
        src="/images/sk-logo.jpg"
        alt="SK GLOBAL EXPORTS"
        className={styles.img}
        style={{
          height: `${size}px`,
          width: `${Math.round(size * 2.15)}px`,
        }}
      />

      {showWordmark && (
        <span className={styles.wordmarkWrap}>
          <span className={`${styles.wordmark} notranslate`} translate="no" style={{ color: wordColor }}>
            SK GLOBAL <span style={{ color: accentColor }}>EXPORTS</span>
          </span>
          {!compact && (
            <span className={styles.sub} style={{ color: subColor }}>
              from india to the world
            </span>
          )}
        </span>
      )}
    </span>
  );
}
