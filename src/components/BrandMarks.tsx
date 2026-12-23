import { useId } from 'react';

export type BrandTone = 'gold-champagne' | 'gold-bronze' | 'gold-fine' | 'ivory' | 'tiffany' | 'espresso';

interface MarkProps {
  tone?: BrandTone;
  className?: string;
}

function useToneFill(tone: BrandTone) {
  const uid = useId().replace(/:/g, '');
  const gradId = `vinow-grad-${uid}`;
  const lowerWingId = `vinow-wing-${uid}`;

  if (tone === 'gold-fine') {
    return {
      fill: `url(#${gradId})`,
      lowerFill: `url(#${lowerWingId})`,
      starFill: '#81D8D0',
      defs: (
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="90%">
            <stop offset="0%" stopColor="#B8965A" />
            <stop offset="44%" stopColor="#F4E5C5" />
            <stop offset="72%" stopColor="#D7B982" />
            <stop offset="100%" stopColor="#9C7B45" />
          </linearGradient>
          <linearGradient id={lowerWingId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5E6C8" />
            <stop offset="100%" stopColor="#9C7B45" />
          </linearGradient>
        </defs>
      ),
    };
  }

  if (tone === 'gold-champagne') {
    return {
      fill: `url(#${gradId})`,
      lowerFill: `url(#${lowerWingId})`,
      starFill: '#81D8D0',
      defs: (
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="85%">
            <stop offset="0%" stopColor="#C9A86A" />
            <stop offset="52%" stopColor="#EBD6AA" />
            <stop offset="100%" stopColor="#F7EAD0" />
          </linearGradient>
          <linearGradient id={lowerWingId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5E6C8" />
            <stop offset="100%" stopColor="#A6854C" />
          </linearGradient>
        </defs>
      ),
    };
  }

  if (tone === 'gold-bronze') {
    return {
      fill: `url(#${gradId})`,
      lowerFill: `url(#${lowerWingId})`,
      starFill: '#81D8D0',
      defs: (
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="85%">
            <stop offset="0%" stopColor="#D7B982" />
            <stop offset="50%" stopColor="#B89458" />
            <stop offset="100%" stopColor="#8C6B38" />
          </linearGradient>
          <linearGradient id={lowerWingId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E6CE9E" />
            <stop offset="100%" stopColor="#8C6B38" />
          </linearGradient>
        </defs>
      ),
    };
  }

  const solidMap: Record<
    Exclude<BrandTone, 'gold-champagne' | 'gold-bronze' | 'gold-fine'>,
    [string, string, string]
  > = {
    ivory: ['#F3F1EC', '#D7B982', '#81D8D0'],
    tiffany: ['#81D8D0', '#9FE8E1', '#F5E6C8'],
    espresso: ['#302925', '#4D423B', '#81D8D0'],
  };

  const [main, lower, star] = solidMap[tone];
  return { fill: main, lowerFill: lower, starFill: star, defs: null };
}

/** Signature VINOW butterfly-V emblem */
export function VinowEmblem({ tone = 'gold-fine', className = '' }: MarkProps) {
  const { fill, lowerFill, defs } = useToneFill(tone);

  return (
    <svg
      viewBox="0 0 112 92"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {defs}
      <path d="M8 14 L38 82 L43 82 L13 14 Z" fill={fill} />
      <path d="M18.5 14 L46.2 76.5 L51.5 64.5 L49 60.5 L45.6 68.5 L23.5 14 Z" fill={fill} />
      <path
        d="M52 50 C53 26, 75 10, 106 4 C95 16, 94 29, 92 40 C89 53, 74 56, 52 50 Z"
        fill={fill}
      />
      <path
        d="M51.5 52.5 C71 56, 83 69, 73 82 C65 91, 52 85, 50.5 70 C49.8 63, 50.3 56.5, 51.5 52.5 Z"
        fill={lowerFill}
      />
    </svg>
  );
}

interface LogoProps {
  tone?: BrandTone;
  layout?: 'horizontal' | 'stacked';
  showEst?: boolean;
  className?: string;
}

/** Full VINOW JEWELRY wordmark with signature Tiffany 4-point diamond star inside O */
export function VinowLogo({
  tone = 'ivory',
  layout = 'horizontal',
  showEst = false,
  className = '',
}: LogoProps) {
  const { fill, lowerFill, starFill, defs } = useToneFill(tone);

  if (layout === 'stacked') {
    return (
      <svg
        viewBox="0 0 280 185"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        role="img"
        aria-label="VINOW JEWELRY"
      >
        {defs}
        {showEst && (
          <>
            <text
              x="44"
              y="56"
              fill={fill}
              opacity="0.68"
              fontFamily="Montserrat, sans-serif"
              fontSize="9.5"
              letterSpacing="3.2"
              textAnchor="middle"
            >
              ESTD
            </text>
            <text
              x="236"
              y="56"
              fill={fill}
              opacity="0.68"
              fontFamily="Montserrat, sans-serif"
              fontSize="9.5"
              letterSpacing="3.2"
              textAnchor="middle"
            >
              2024
            </text>
          </>
        )}
        <g transform="translate(88, 6) scale(0.92)">
          <path d="M8 14 L38 82 L43 82 L13 14 Z" fill={fill} />
          <path d="M18.5 14 L46.2 76.5 L51.5 64.5 L49 60.5 L45.6 68.5 L23.5 14 Z" fill={fill} />
          <path
            d="M52 50 C53 26, 75 10, 106 4 C95 16, 94 29, 92 40 C89 53, 74 56, 52 50 Z"
            fill={fill}
          />
          <path
            d="M51.5 52.5 C71 56, 83 69, 73 82 C65 91, 52 85, 50.5 70 C49.8 63, 50.3 56.5, 51.5 52.5 Z"
            fill={lowerFill}
          />
        </g>

        <g transform="translate(18, 105)">
          <path d="M4 4 L23 44 L25.2 44 L6.5 4 Z" fill={fill} />
          <path d="M10.5 4 L26 37.5 L42 4 L44.6 4 L25.6 45 L8 4 Z" fill={fill} />
          <path d="M56 4 H62 V5.6 H60.1 V42.4 H62 V44 H56 V42.4 H57.9 V5.6 H56 Z" fill={fill} />
          <path
            d="M74 4 H77.5 C83 18, 92 31, 104 41 V5.6 H102 V4 H108 V5.6 H106 V45 H103.8 C94 37, 83 22, 76.2 9.5 V42.4 H78.5 V44 H72 V42.4 H74 Z"
            fill={fill}
          />
          <ellipse cx="141" cy="24.2" rx="20.2" ry="20.4" stroke={fill} strokeWidth="2.1" />
          <path
            d="M141 15.8 C141.7 21, 143 22.8, 146.5 24.2 C143 25.6, 141.7 27.4, 141 32.6 C140.3 27.4, 139 25.6, 135.5 24.2 C139 22.8, 140.3 21, 141 15.8 Z"
            fill={starFill}
          />
          <path d="M170 4 L188 44 L190.5 44 L203 18.5 L215.5 44 L218 44 L236 4 L233.4 4 L216.8 40 L204.2 14.5 L201.8 14.5 L189.3 40 L172.7 4 Z" fill={fill} />
          <path d="M196 4 L214.2 41 L215.8 37.8 L198.6 4 Z" fill={fill} />
        </g>

        <text
          x="140"
          y="174"
          fill={starFill}
          opacity="0.92"
          fontFamily="Montserrat, sans-serif"
          fontSize="12.5"
          fontWeight="400"
          letterSpacing="7.5"
          textAnchor="middle"
        >
          JEWELRY
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 340 84"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="VINOW JEWELRY"
    >
      {defs}
      <g transform="translate(0, 4) scale(0.8)">
        <path d="M8 14 L38 82 L43 82 L13 14 Z" fill={fill} />
        <path d="M18.5 14 L46.2 76.5 L51.5 64.5 L49 60.5 L45.6 68.5 L23.5 14 Z" fill={fill} />
        <path
          d="M52 50 C53 26, 75 10, 106 4 C95 16, 94 29, 92 40 C89 53, 74 56, 52 50 Z"
          fill={fill}
        />
        <path
          d="M51.5 52.5 C71 56, 83 69, 73 82 C65 91, 52 85, 50.5 70 C49.8 63, 50.3 56.5, 51.5 52.5 Z"
          fill={lowerFill}
        />
      </g>

      <g transform="translate(102, 10) scale(0.95)">
        <path d="M4 4 L23 44 L25.2 44 L6.5 4 Z" fill={fill} />
        <path d="M10.5 4 L26 37.5 L42 4 L44.6 4 L25.6 45 L8 4 Z" fill={fill} />
        <path d="M56 4 H62 V5.6 H60.1 V42.4 H62 V44 H56 V42.4 H57.9 V5.6 H56 Z" fill={fill} />
        <path
          d="M74 4 H77.5 C83 18, 92 31, 104 41 V5.6 H102 V4 H108 V5.6 H106 V45 H103.8 C94 37, 83 22, 76.2 9.5 V42.4 H78.5 V44 H72 V42.4 H74 Z"
          fill={fill}
        />
        <ellipse cx="141" cy="24.2" rx="20.2" ry="20.4" stroke={fill} strokeWidth="2.1" />
        <path
          d="M141 15.8 C141.7 21, 143 22.8, 146.5 24.2 C143 25.6, 141.7 27.4, 141 32.6 C140.3 27.4, 139 25.6, 135.5 24.2 C139 22.8, 140.3 21, 141 15.8 Z"
          fill={starFill}
        />
        <path d="M170 4 L188 44 L190.5 44 L203 18.5 L215.5 44 L218 44 L236 4 L233.4 4 L216.8 40 L204.2 14.5 L201.8 14.5 L189.3 40 L172.7 4 Z" fill={fill} />
        <path d="M196 4 L214.2 41 L215.8 37.8 L198.6 4 Z" fill={fill} />
      </g>

      <text
        x="217"
        y="74"
        fill={starFill}
        opacity="0.92"
        fontFamily="Montserrat, sans-serif"
        fontSize="11.5"
        fontWeight="400"
        letterSpacing="7.5"
        textAnchor="middle"
      >
        JEWELRY
      </text>
    </svg>
  );
}

/** Signature wavy butterfly divider in fine gold / Tiffany tones */
export function ButterflyWave({
  tone = 'gold-fine',
  className = '',
  flip = false,
}: MarkProps & { flip?: boolean }) {
  const { fill, defs } = useToneFill(tone);

  const butterflyPath =
    'M0 0 C-2 -12, -13 -16, -18 -8 C-21 -3, -15 6, 0 5 C15 6, 23 -5, 28 -16 C18 -13, 10 -18, 3 -11 C1 -8, 0 -4, 0 0 Z';

  return (
    <svg
      viewBox="0 0 920 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
      aria-hidden="true"
    >
      {defs}
      <path
        d="M8 62 C140 98, 280 28, 450 56 C610 82, 760 22, 912 66"
        stroke={fill}
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.7"
      />
      <g fill={fill} opacity="0.86">
        <path d={butterflyPath} transform="translate(72, 62) rotate(12) scale(0.55)" />
        <path d={butterflyPath} transform="translate(154, 67) rotate(6) scale(0.95)" />
        <path d={butterflyPath} transform="translate(238, 52) rotate(-10) scale(0.58)" />
        <path d={butterflyPath} transform="translate(335, 36) rotate(-5) scale(1.05)" />
        <path d={butterflyPath} transform="translate(432, 42) rotate(9) scale(0.62)" />
        <path d={butterflyPath} transform="translate(534, 58) rotate(11) scale(0.92)" />
        <path d={butterflyPath} transform="translate(632, 54) rotate(-8) scale(0.56)" />
        <path d={butterflyPath} transform="translate(736, 36) rotate(-4) scale(1.0)" />
        <path d={butterflyPath} transform="translate(838, 44) rotate(12) scale(0.6)" />
      </g>
    </svg>
  );
}

/** Subtle architectural botanical butterfly watermark */
export function ButterflyPatternWatermark({ className = '' }: { className?: string }) {
  const uid = useId().replace(/:/g, '');
  const patId = `vinow-pat-${uid}`;

  return (
    <svg
      className={className}
      width="100%"
      height="100%"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <pattern id={patId} width="140" height="220" patternUnits="userSpaceOnUse">
          <path
            d="M70 0 C58 55, 82 110, 70 165 C64 190, 72 208, 70 220"
            stroke="currentColor"
            strokeWidth="0.9"
            fill="none"
            opacity="0.55"
          />
          <path
            d="M64 46 C48 24, 34 32, 40 50 C44 60, 56 58, 64 46 Z"
            fill="currentColor"
            opacity="0.7"
          />
          <path
            d="M64 52 C50 60, 44 74, 54 78 C62 81, 66 68, 64 52 Z"
            fill="currentColor"
            opacity="0.5"
          />
          <path
            d="M76 46 C92 24, 106 32, 100 50 C96 60, 84 58, 76 46 Z"
            fill="currentColor"
            opacity="0.7"
          />
          <path
            d="M76 52 C90 60, 96 74, 86 78 C78 81, 74 68, 76 52 Z"
            fill="currentColor"
            opacity="0.5"
          />
          <path
            d="M66 148 C56 135, 48 140, 52 151 C55 157, 61 156, 66 148 Z"
            fill="currentColor"
            opacity="0.55"
          />
          <path
            d="M74 148 C84 135, 92 140, 88 151 C85 157, 79 156, 74 148 Z"
            fill="currentColor"
            opacity="0.55"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patId})`} />
    </svg>
  );
}
