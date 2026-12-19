import FadeUp from '../animations/FadeUp';
import BlurText from '../reactbits/BlurText';
import styles from './SectionHeading.module.css';

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  intro,
  align = 'left',
  as = 'h2',
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
}) {
  const HeadingTag = as;
  const isCenter = align === 'center';

  return (
    <FadeUp className={`${styles.wrapper} ${isCenter ? styles.center : ''}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <div className={styles.titleRow}>
        {LeftIcon && <LeftIcon size={22} color="var(--forest)" aria-hidden="true" />}
        <HeadingTag className={styles.title}>
          <BlurText text={title} />
          {highlight && (
            <>
              {' '}
              <span style={{ color: 'var(--forest)' }}>
                <BlurText text={highlight} delay={0.12} />
              </span>
            </>
          )}
        </HeadingTag>
        {RightIcon && <RightIcon size={22} color="var(--forest)" aria-hidden="true" />}
      </div>
      {intro && <p className={styles.intro}>{intro}</p>}
    </FadeUp>
  );
}
