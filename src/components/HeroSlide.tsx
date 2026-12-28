import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { RobertoBravoHeroLogo } from './BrandMarks';
import './HeroSlide.css';

const HERO_VIDEO_ESPRESSO = './video/ROBERTO_BRAVO_60SN_RU.mp4';
const HERO_VIDEO_ICE = './video/ROBERTO_BRAVO_60SN_RU.mp4';

function isMidnightIceTheme(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  const q = params.get('theme');
  if (q === 'ice' || q === 'midnight-ice') return true;
  if (q === 'espresso') return false;
  return document.documentElement.getAttribute('data-theme') === 'midnight-ice';
}

interface HeroSlideProps {
  heroVideoUrl?: string;
  heroVideoIceUrl?: string;
}

export function HeroSlide({ heroVideoUrl, heroVideoIceUrl }: HeroSlideProps) {
  const { t } = useLanguage();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const espressoSrc = heroVideoUrl || HERO_VIDEO_ESPRESSO;
  const iceSrc = heroVideoIceUrl || HERO_VIDEO_ICE;
  const [videoSrc, setVideoSrc] = useState<string>(() =>
    isMidnightIceTheme() ? iceSrc : espressoSrc,
  );

  useEffect(() => {
    const syncThemeVideo = () => {
      setVideoSrc(isMidnightIceTheme() ? iceSrc : espressoSrc);
    };
    syncThemeVideo();

    const mo = new MutationObserver(syncThemeVideo);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => mo.disconnect();
  }, [espressoSrc, iceSrc]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Ensure muted/playsinline attributes exist in DOM (React only sets the JS property)
    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');

    const tryPlay = () => {
      if (!video || !video.paused) return;
      video.muted = true;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Will retry on loadeddata/canplay or first user interaction
        });
      }
    };

    const onVisibilityChange = () => {
      if (!document.hidden) tryPlay();
    };

    tryPlay();
    video.addEventListener('loadedmetadata', tryPlay);
    video.addEventListener('loadeddata', tryPlay);
    video.addEventListener('canplay', tryPlay);
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('pointerdown', tryPlay, { passive: true, once: true });
    window.addEventListener('touchstart', tryPlay, { passive: true, once: true });

    return () => {
      video.removeEventListener('loadedmetadata', tryPlay);
      video.removeEventListener('loadeddata', tryPlay);
      video.removeEventListener('canplay', tryPlay);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pointerdown', tryPlay);
      window.removeEventListener('touchstart', tryPlay);
    };
  }, [videoSrc]);

  return (
    <section id="hero" className="hero" aria-label={t.hero.aria}>
      <video
        key={videoSrc}
        ref={videoRef}
        className="hero__video"
        src={videoSrc}
        autoPlay
        loop
        muted
        playsInline
        controls={false}
        controlsList="nodownload nofullscreen noremoteplayback noplaybackrate"
        preload="auto"
        disablePictureInPicture
        disableRemotePlayback
        tabIndex={-1}
        aria-hidden="true"
        onContextMenu={(e) => e.preventDefault()}
        onError={() => {
          if (videoSrc !== HERO_VIDEO_ESPRESSO) {
            setVideoSrc(HERO_VIDEO_ESPRESSO);
          }
        }}
      />

      {/* Cinematic vignette for effortless legibility without obscuring the video */}
      <div className="hero__scrim" aria-hidden="true" />

      {/* Luxury Hero Overlay: Stacked ROBERTO BRAVO SVG Brand Lockup + Address + Primary CTA */}
      <div className="container hero__content">
        <div className="hero__box">
          <h1 className="hero__brand" aria-label="ROBERTO BRAVO — Handmade Unique Jewelry">
            <RobertoBravoHeroLogo className="hero__brand-svg" />
          </h1>
          <p className="hero__subtitle">{t.hero.subtitle}</p>
          <div className="hero__actions">
            <a href="#catalog" className="btn btn--primary hero__cta-primary">
              <span>{t.hero.ctaPrimary}</span>
              <ArrowDownRight size={16} strokeWidth={1.7} />
            </a>
            <a href="#contacts" className="btn hero__cta-secondary">
              <span>{t.hero.ctaSecondary}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
