import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import './HeroSlide.css';

const HERO_VIDEO_ESPRESSO = './video/ROBERTO_BRAVO_60SN_RU.mp4';
const HERO_VIDEO_ICE = './video/ROBERTO_BRAVO_SALSA_60SN.mp4';

function isMidnightIceTheme(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  const q = params.get('theme');
  if (q === 'ice' || q === 'midnight-ice') return true;
  if (q === 'espresso') return false;
  return document.documentElement.getAttribute('data-theme') === 'midnight-ice';
}

export function HeroSlide() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoSrc, setVideoSrc] = useState<string>(() =>
    isMidnightIceTheme() ? HERO_VIDEO_ICE : HERO_VIDEO_ESPRESSO,
  );

  useEffect(() => {
    const syncThemeVideo = () => {
      setVideoSrc(isMidnightIceTheme() ? HERO_VIDEO_ICE : HERO_VIDEO_ESPRESSO);
    };
    syncThemeVideo();

    const mo = new MutationObserver(syncThemeVideo);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => mo.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Autoplay may be deferred by browser policy until interaction
      });
    }
  }, [videoSrc]);

  return (
    <section id="hero" className="hero" aria-label="ROBERTO BRAVO — Главный экран">
      <video
        key={videoSrc}
        ref={videoRef}
        className="hero__video"
        src={videoSrc}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
      />

      {/* Cinematic vignette for effortless legibility without obscuring the video */}
      <div className="hero__scrim" aria-hidden="true" />

      {/* Luxury Hero Overlay: Prominent Tenor Sans Brand + Clear UX Value + Primary CTA */}
      <div className="container hero__content">
        <div className="hero__box">
          <h1 className="hero__brand">ROBERTO BRAVO</h1>
          <p className="hero__subtitle">
            Уникальные ювелирные украшения ручной работы · Москва, ТЦ «Капитолий»
          </p>
          <div className="hero__actions">
            <a href="#catalog" className="btn btn--primary hero__cta-primary">
              <span>Смотреть коллекцию</span>
              <ArrowDownRight size={16} strokeWidth={1.7} />
            </a>
            <a href="#contacts" className="btn hero__cta-secondary">
              <span>Записаться на примерку</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
