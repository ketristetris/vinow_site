import { RB_MONOGRAM, RB_TAGLINE, RB_WORDMARK } from '../data/rbLogoPaths';

interface RobertoBravoLogoProps {
  layout?: 'horizontal' | 'stacked' | 'wordmark' | 'monogram';
  tone?: 'dark' | 'light';
  className?: string;
}

/** Official ROBERTO BRAVO 2024 vector logo adapted to Brandbook Pantone tones */
export function RobertoBravoLogo({
  layout = 'horizontal',
  tone = 'dark',
  className = '',
}: RobertoBravoLogoProps) {
  const wordmarkFill = tone === 'light' ? '#F3EDE8' : '#302925';
  const monogramFill = tone === 'light' ? '#D6CFC4' : '#969074';
  const dividerStroke = tone === 'light' ? 'rgba(243, 237, 232, 0.35)' : 'rgba(129, 113, 104, 0.45)';
  const taglineFill = tone === 'light' ? '#D6E4E9' : '#817168';

  if (layout === 'monogram') {
    return (
      <svg
        viewBox={`0 0 ${RB_MONOGRAM.width} ${RB_MONOGRAM.height}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="ROBERTO BRAVO"
      >
        <path d={RB_MONOGRAM.d} fill={monogramFill} />
      </svg>
    );
  }

  if (layout === 'wordmark') {
    return (
      <svg
        viewBox={`0 0 ${RB_WORDMARK.width} ${RB_WORDMARK.height}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="ROBERTO BRAVO"
      >
        <path d={RB_WORDMARK.d} fill={wordmarkFill} />
      </svg>
    );
  }

  if (layout === 'stacked') {
    return (
      <svg
        viewBox="0 0 1720 885"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="ROBERTO BRAVO — Уникальные ювелирные украшения ручной работы"
      >
        <g transform="translate(670, 0)">
          <path d={RB_MONOGRAM.d} fill={monogramFill} />
        </g>
        <g transform="translate(0, 588)">
          <path d={RB_WORDMARK.d} fill={wordmarkFill} />
        </g>
        <g transform="translate(133.3, 835)">
          <path d={RB_TAGLINE.d} fill={taglineFill} />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 2180 490"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="ROBERTO BRAVO"
    >
      <g transform="translate(0, 0)">
        <path d={RB_MONOGRAM.d} fill={monogramFill} />
      </g>
      <line
        x1="448"
        y1="104"
        x2="448"
        y2="386"
        stroke={dividerStroke}
        strokeWidth="12"
      />
      <g transform="translate(520, 152) scale(0.955)">
        <path d={RB_WORDMARK.d} fill={wordmarkFill} />
      </g>
    </svg>
  );
}
