import { useEffect, useId, useState } from 'react';
import './Preloader.css';

interface PreloaderProps {
  durationMs?: number;
}

export function Preloader({ durationMs = 1500 }: PreloaderProps) {
  const [leaving, setLeaving] = useState(false);
  const [hidden, setHidden] = useState(false);
  const uid = useId().replace(/:/g, '');
  const wingGradId = `preloader-wing-${uid}`;
  const arcGradId = `preloader-arc-${uid}`;

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const activeDuration = prefersReduced ? 450 : durationMs;

    const fadeTimer = window.setTimeout(() => {
      setLeaving(true);
    }, activeDuration);

    const unmountTimer = window.setTimeout(() => {
      setHidden(true);
    }, activeDuration + 480);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(unmountTimer);
    };
  }, [durationMs]);

  if (hidden) return null;

  return (
    <div
      className={`preloader ${leaving ? 'preloader--leaving' : ''}`}
      role="status"
      aria-label="Загрузка VINOW JEWELRY"
    >
      <div className="preloader__stage">
        {/* Circular orbit track & bronze progress arc */}
        <svg
          className="preloader__rings"
          viewBox="0 0 220 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={arcGradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#D1A981" />
              <stop offset="52%" stopColor="#B08054" />
              <stop offset="100%" stopColor="#8D582B" />
            </linearGradient>
          </defs>

          {/* Subtle outer orbit guide */}
          <circle
            cx="110"
            cy="110"
            r="84"
            stroke="rgba(48, 41, 37, 0.13)"
            strokeWidth="1"
          />

          {/* Faint inner architectural halo */}
          <circle
            cx="110"
            cy="110"
            r="68"
            stroke="rgba(176, 128, 84, 0.22)"
            strokeWidth="0.75"
            strokeDasharray="2 5"
          />

          {/* Animated circular path drawn behind the orbiting butterfly */}
          <circle
            cx="110"
            cy="110"
            r="84"
            stroke={`url(#${arcGradId})`}
            strokeWidth="1.5"
            strokeLinecap="round"
            className="preloader__arc"
            transform="rotate(-90 110 110)"
          />
        </svg>

        {/* Orbiting VINOW butterfly flying around the circular track */}
        <div className="preloader__orbit" aria-hidden="true">
          <div className="preloader__butterfly-wrap">
            <svg
              className="preloader__butterfly"
              viewBox="0 0 64 56"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id={wingGradId} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#DFBC98" />
                  <stop offset="50%" stopColor="#B08054" />
                  <stop offset="100%" stopColor="#7A4C25" />
                </linearGradient>
              </defs>
              {/* Graceful paired butterfly wings matching VINOW brand motif */}
              <g className="preloader__wing-left">
                <path
                  d="M31 29 C26 14, 13 6, 4 12 C0 15, 2 24, 12 28 C18 30.5, 25 30.5, 31 29 Z"
                  fill={`url(#${wingGradId})`}
                />
                <path
                  d="M31 31 C22 33, 12 39, 15 47 C17.5 52, 26 50, 29.5 41 C30.7 37.5, 31 34, 31 31 Z"
                  fill={`url(#${wingGradId})`}
                  opacity="0.82"
                />
              </g>
              <g className="preloader__wing-right">
                <path
                  d="M33 29 C38 14, 51 6, 60 12 C64 15, 62 24, 52 28 C46 30.5, 39 30.5, 33 29 Z"
                  fill={`url(#${wingGradId})`}
                />
                <path
                  d="M33 31 C42 33, 52 39, 49 47 C46.5 52, 38 50, 34.5 41 C33.3 37.5, 33 34, 33 31 Z"
                  fill={`url(#${wingGradId})`}
                  opacity="0.82"
                />
              </g>
              {/* Tiny 4-point sparkle accent */}
              <path
                d="M32 16 C32.5 21, 33.4 22.5, 36 23.5 C33.4 24.5, 32.5 26, 32 30 C31.5 26, 30.6 24.5, 28 23.5 C30.6 22.5, 31.5 21, 32 16 Z"
                fill="#302925"
                opacity="0.72"
              />
            </svg>
          </div>
        </div>

        {/* Centered brand signature */}
        <div className="preloader__center">
          <span className="preloader__wordmark">VINOW</span>
          <span className="preloader__sub">JEWELRY</span>
        </div>
      </div>
    </div>
  );
}
