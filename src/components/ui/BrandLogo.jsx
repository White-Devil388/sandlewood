export default function BrandLogo({
  size = 38,
  showWordmark = true,
  compact = false,
  tone = 'dark', // 'dark' for light surfaces, 'light' for dark/photo surfaces
}) {
  const isLight = tone === 'light';
  const wordColor = isLight ? 'var(--on-forest)' : 'var(--forest-deep)';
  const accentColor = isLight ? 'var(--leaf)' : 'var(--forest)';
  const subColor = isLight ? 'var(--on-forest-muted)' : 'var(--ink-muted)';

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: compact ? '0.55rem' : '0.75rem',
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="60" height="60" rx="14" fill="#2F5D3E" />
        <rect
          x="3"
          y="3"
          width="58"
          height="58"
          rx="13"
          stroke="#B8DB70"
          strokeWidth="1.5"
          strokeOpacity="0.75"
        />
        <path
          d="M32 11C25 18 21 25 21 32C21 38.5 25.5 43.5 32 45.5C38.5 43.5 43 38.5 43 32C43 25 39 18 32 11Z"
          stroke="#F2F5E3"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path
          d="M32 17V50M32 29L25.5 23.5M32 35.5L38.5 30"
          stroke="#B8DB70"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <text
          x="32"
          y="57.5"
          textAnchor="middle"
          fill="#F2F5E3"
          fontFamily="Georgia, serif"
          fontSize="9"
          fontWeight="700"
          letterSpacing="2.4"
        >
          SK
        </text>
      </svg>

      {showWordmark && (
        <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 600,
              fontSize: compact ? '1.08rem' : '1.25rem',
              letterSpacing: '0.07em',
              color: wordColor,
            }}
          >
            SK GLOBAL <span style={{ color: accentColor }}>EXPORTS</span>
          </span>
          {!compact && (
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.62rem',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: subColor,
                marginTop: '2px',
              }}
            >
              from india to the world
            </span>
          )}
        </span>
      )}
    </span>
  );
}
