import { RB_MONOGRAM, RB_WORDMARK } from '../data/rbLogoPaths';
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

  // Horizontal header lockup: VIKTORIA BRAVO | [Butterfly-V] [RB Butterfly Monogram]
  // Uses flex layout so the divider line is strictly equidistant from text and icons in every browser
  return (
    <span
      className={`rb-header-lockup ${tone === 'dark' ? 'rb-header-lockup--dark' : ''} ${className}`}
      aria-label="VIKTORIA BRAVO"
    >
      <span className="rb-header-lockup__text" style={{ color: wordmarkFill }}>
        VIKTORIA BRAVO
      </span>
      <span
        className="rb-header-lockup__divider"
        style={{ backgroundColor: dividerStroke }}
        aria-hidden="true"
      />
      <span className="rb-header-lockup__icons" aria-hidden="true">
        <svg
          viewBox={`0 0 ${VINOW_V_EMBLEM.width} ${VINOW_V_EMBLEM.height}`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="rb-header-lockup__icon rb-header-lockup__icon--v"
        >
          <path d={VINOW_V_EMBLEM.d} fill={emblemFill} />
        </svg>
        <svg
          viewBox={`0 0 ${RB_MONOGRAM.width} ${RB_MONOGRAM.height}`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="rb-header-lockup__icon rb-header-lockup__icon--rb"
        >
          <path d={RB_MONOGRAM.d} fill={emblemFill} />
        </svg>
      </span>
    </span>
  );
}

/** Official stacked ROBERTO BRAVO vector logo: RB butterfly monogram + ROBERTO BRAVO + HANDMADE UNIQUE JEWELRY */
export function RobertoBravoHeroLogo({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1720 920"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="ROBERTO BRAVO — Handmade Unique Jewelry"
    >
      <g transform="translate(612, 0)">
        <path d={RB_MONOGRAM.d} fill="currentColor" />
      </g>
      <g transform="translate(0, 598)">
        <path d={RB_WORDMARK.d} fill="currentColor" />
      </g>
      <text
        x="860"
        y="904"
        textAnchor="middle"
        fill="currentColor"
        fontFamily="'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif"
        fontSize="72"
        fontWeight="600"
        letterSpacing="16"
      >
        HANDMADE UNIQUE JEWELRY
      </text>
    </svg>
  );
}
