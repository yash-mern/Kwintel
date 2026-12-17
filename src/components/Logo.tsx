type LogoProps = { mark?: number; word?: number; color?: string; accent?: string };

/** The Kwintel logo (option C): keystone mark + lowercase wordmark with a brass keystone dot on the "i". */
export default function Logo({ mark = 34, word = 27, color = '#FFFFFF', accent = '#C9A66B' }: LogoProps) {
  const dotW = Math.round(word * 0.2);
  const dotH = Math.round(word * 0.16);
  return (
    <>
      <svg viewBox="0 0 64 64" width={mark} height={mark} aria-hidden="true">
        <rect x="8" y="8" width="8" height="48" fill={color} />
        <polygon points="19,28 30,22 30,42 19,36" fill={accent} />
        <polygon points="32,22 46,8 55,8 32,31" fill={color} />
        <polygon points="32,33 55,56 46,56 32,42" fill={color} />
      </svg>
      <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: word, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1, color }}>
        kw
        <span style={{ position: 'relative', display: 'inline-block' }}>
          ı
          <svg viewBox="0 0 30 24" width={dotW} height={dotH} aria-hidden="true"
            style={{ position: 'absolute', left: '50%', top: Math.round(word * 0.12), marginLeft: -dotW / 2 }}>
            <polygon points="0,0 30,0 23,24 7,24" fill={accent} />
          </svg>
        </span>
        ntel
      </span>
    </>
  );
}
