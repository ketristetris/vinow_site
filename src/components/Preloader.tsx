import { useEffect, useState } from 'react';
import { RobertoBravoLogo } from './BrandMarks';
import './Preloader.css';

interface PreloaderProps {
  durationMs?: number;
}

export function Preloader({ durationMs = 1100 }: PreloaderProps) {
  const [leaving, setLeaving] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const activeDuration = prefersReduced ? 350 : durationMs;

    const fadeTimer = window.setTimeout(() => {
      setLeaving(true);
    }, activeDuration);

    const unmountTimer = window.setTimeout(() => {
      setHidden(true);
    }, activeDuration + 440);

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
      aria-label="Загрузка ROBERTO BRAVO"
    >
      <div className="preloader__stack">
        <div className="preloader__mark">
          <RobertoBravoLogo layout="monogram" tone="light" className="preloader__monogram" />
        </div>
        <div className="preloader__brand">
          <RobertoBravoLogo layout="wordmark" tone="light" className="preloader__wordmark-svg" />
          <div className="preloader__progress" aria-hidden="true">
            <span className="preloader__progress-bar" />
          </div>
          <span className="preloader__tagline">Уникальные ювелирные украшения ручной работы</span>
        </div>
      </div>
    </div>
  );
}
