import { memo, useCallback, useEffect, useState } from 'react';
import { Leaf } from 'lucide-react';

function SafeImage({
  src,
  alt,
  label,
  className = '',
  style = {},
  loading = 'lazy',
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  const handleError = useCallback(() => {
    setFailed(true);
  }, []);

  if (!src || failed) {
    return (
      <div
        className={className}
        role={alt ? 'img' : undefined}
        aria-label={alt || undefined}
        aria-hidden={!alt}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1.25rem',
          textAlign: 'center',
          background: 'linear-gradient(155deg, var(--leaf-soft) 0%, var(--paper) 100%)',
          border: '1px solid var(--leaf-border)',
          color: 'var(--forest-ink)',
          gap: '0.4rem',
          ...style,
        }}
      >
        <Leaf size={24} color="#6E231D" aria-hidden="true" />
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.15rem',
            fontWeight: 600,
            color: 'var(--forest)',
          }}
        >
          SK GLOBAL EXPORTS
        </span>
        {(label || alt) && (
          <span
            style={{
              fontSize: '0.8rem',
              color: 'var(--ink-muted)',
            }}
          >
            {label || alt}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      className={className}
      style={style}
      onError={handleError}
    />
  );
}

export default memo(SafeImage);
