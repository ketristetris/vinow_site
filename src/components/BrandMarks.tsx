import { VINOW_V_EMBLEM } from '../data/vinowLogoPaths';

interface BrandLogoProps {
  layout?: 'horizontal' | 'stacked' | 'wordmark' | 'monogram';
  tone?: 'dark' | 'light';
  className?: string;
}

/** Official VINOW BRAVO vector logo — Butterfly-V emblem + VINOW BRAVO in warm beige-white tones */
export function RobertoBravoLogo({
  layout = 'horizontal',
  tone = 'dark',
  className = '',
}: BrandLogoProps) {
  const wordmarkFill = tone === 'light' ? '#F3EDE8' : '#302925';
  const emblemFill = tone === 'light' ? '#E9E2D9' : '#969074';
  const dividerStroke = tone === 'light' ? 'rgba(243, 237, 232, 0.34)' : 'rgba(129, 113, 104, 0.45)';
  const taglineFill = tone === 'light' ? '#D6E4E9' : '#817168';

  if (layout === 'monogram') {
    return (
      <svg
        viewBox={`0 0 ${VINOW_V_EMBLEM.width} ${VINOW_V_EMBLEM.height}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="VINOW BRAVO"
      >
        <path d={VINOW_V_EMBLEM.d} fill={emblemFill} />
      </svg>
    );
  }

  if (layout === 'wordmark') {
    return (
      <svg
        viewBox="0 0 640 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="VINOW BRAVO"
      >
        <text
          x="0"
          y="54"
          fill={wordmarkFill}
          fontFamily="'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif"
          fontSize="54"
          fontWeight="400"
          letterSpacing="11"
        >
          VINOW BRAVO
        </text>
      </svg>
    );
  }

  if (layout === 'stacked') {
    return (
      <svg
        viewBox="0 0 640 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="VINOW BRAVO"
      >
        <g transform="translate(228, 0) scale(1.16)">
          <path d={VINOW_V_EMBLEM.d} fill={emblemFill} />
        </g>
        <text
          x="320"
          y="214"
          textAnchor="middle"
          fill={wordmarkFill}
          fontFamily="'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif"
          fontSize="52"
          fontWeight="400"
          letterSpacing="10"
        >
          VINOW BRAVO
        </text>
        <text
          x="320"
          y="258"
          textAnchor="middle"
          fill={taglineFill}
          fontFamily="'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif"
          fontSize="14"
          fontWeight="400"
          letterSpacing="4.5"
        >
          УНИКАЛЬНЫЕ ЮВЕЛИРНЫЕ УКРАШЕНИЯ РУЧНОЙ РАБОТЫ
        </text>
      </svg>
    );
  }

  // Horizontal header lockup: Butterfly-V emblem + soft divider + VINOW BRAVO in warm beige-white
  return (
    <svg
      viewBox="0 0 790 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="VINOW BRAVO"
    >
      <g transform="translate(0, 6) scale(0.92)">
        <path d={VINOW_V_EMBLEM.d} fill={emblemFill} />
      </g>
      <line
        x1="170"
        y1="26"
        x2="170"
        y2="94"
        stroke={dividerStroke}
        strokeWidth="2.4"
      />
      <text
        x="198"
        y="77"
        fill={wordmarkFill}
        fontFamily="'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif"
        fontSize="49"
        fontWeight="400"
        letterSpacing="9.5"
      >
        VINOW BRAVO
      </text>
    </svg>
  );
}
