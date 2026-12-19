export default function BotanicalSprig({
  size = 110,
  flip = false,
  color = 'var(--forest)',
  opacity = 0.22,
  style = {},
}) {
  return (
    <svg
      width={size}
      height={size * 0.72}
      viewBox="0 0 140 100"
      fill="none"
      aria-hidden="true"
      style={{
        opacity,
        transform: flip ? 'scaleX(-1) scaleY(-1)' : undefined,
        pointerEvents: 'none',
        ...style,
      }}
    >
      <path
        d="M12 86C42 66 76 46 126 16"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M36 71C28 55 34 42 48 40C47 54 44 64 36 71Z"
        stroke={color}
        strokeWidth="1.4"
        fill="rgba(227, 168, 124, 0.22)"
      />
      <path
        d="M64 53C56 37 62 24 76 22C75 36 72 46 64 53Z"
        stroke={color}
        strokeWidth="1.4"
        fill="rgba(227, 168, 124, 0.22)"
      />
      <path
        d="M92 36C85 21 91 9 104 8C103 21 100 30 92 36Z"
        stroke={color}
        strokeWidth="1.4"
        fill="rgba(227, 168, 124, 0.22)"
      />
      <path
        d="M54 60C68 62 80 70 84 82C70 81 60 72 54 60Z"
        stroke={color}
        strokeWidth="1.4"
        fill="rgba(227, 168, 124, 0.18)"
      />
      <path
        d="M84 41C98 43 110 51 114 63C100 62 90 53 84 41Z"
        stroke={color}
        strokeWidth="1.4"
        fill="rgba(227, 168, 124, 0.18)"
      />
    </svg>
  );
}
