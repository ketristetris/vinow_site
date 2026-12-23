import { useId } from 'react';
import { RB_MONOGRAM, RB_TAGLINE, RB_WORDMARK } from '../data/rbLogoPaths';

interface RobertoBravoLogoProps {
  layout?: 'horizontal' | 'stacked' | 'wordmark' | 'monogram';
  className?: string;
}

/** Official ROBERTO BRAVO 2024 vector logo (exact paths from RB LOGO RU 2024.ai) */
export function RobertoBravoLogo({
  layout = 'horizontal',
  className = '',
}: RobertoBravoLogoProps) {
  const uid = useId().replace(/:/g, '');
  const goldGradId = `rb-gold-${uid}`;

  if (layout === 'monogram') {
    return (
      <svg
        viewBox={`0 0 ${RB_MONOGRAM.width} ${RB_MONOGRAM.height}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="ROBERTO BRAVO"
      >
        <defs>
          <linearGradient id={goldGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5E6C8" />
            <stop offset="52%" stopColor="#D7B982" />
            <stop offset="100%" stopColor="#B5935A" />
          </linearGradient>
        </defs>
        <path d={RB_MONOGRAM.d} fill={`url(#${goldGradId})`} />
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
        <path d={RB_WORDMARK.d} fill="#F3F1EC" />
      </svg>
    );
  }

  if (layout === 'stacked') {
    // Full official vertical lockup: Champagne-gold Monogram + Pearl Ivory Wordmark + Tiffany Tagline
    return (
      <svg
        viewBox="0 0 1720 885"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="ROBERTO BRAVO — Уникальные ювелирные украшения ручной работы"
      >
        <defs>
          <linearGradient id={goldGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5E6C8" />
            <stop offset="52%" stopColor="#D7B982" />
            <stop offset="100%" stopColor="#B5935A" />
          </linearGradient>
        </defs>
        <g transform="translate(670, 0)">
          <path d={RB_MONOGRAM.d} fill={`url(#${goldGradId})`} />
        </g>
        <g transform="translate(0, 588)">
          <path d={RB_WORDMARK.d} fill="#F3F1EC" />
        </g>
        <g transform="translate(133.3, 835)">
          <path d={RB_TAGLINE.d} fill="#81D8D0" opacity="0.88" />
        </g>
      </svg>
    );
  }

  // Laconic horizontal lockup for the fixed dark obsidian header:
  // Champagne-gold Monogram + whisper-thin Tiffany/Gold divider + Pearl Ivory ROBERTO BRAVO wordmark
  return (
    <svg
      viewBox="0 0 2180 490"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="ROBERTO BRAVO"
    >
      <defs>
        <linearGradient id={goldGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5E6C8" />
          <stop offset="52%" stopColor="#D7B982" />
          <stop offset="100%" stopColor="#B5935A" />
        </linearGradient>
      </defs>
      <g transform="translate(0, 0)">
        <path d={RB_MONOGRAM.d} fill={`url(#${goldGradId})`} />
      </g>
      <line
        x1="448"
        y1="108"
        x2="448"
        y2="384"
        stroke="#81D8D0"
        strokeOpacity="0.35"
        strokeWidth="9"
      />
      <g transform="translate(520, 152) scale(0.955)">
        <path d={RB_WORDMARK.d} fill="#F3F1EC" />
      </g>
    </svg>
  );
}
