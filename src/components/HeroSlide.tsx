import { useEffect, useRef } from 'react';
import './HeroSlide.css';

const HERO_VIDEO_SRC = './video/ROBERTO_BRAVO_SALSA%2060%20SN.mp4';

export function HeroSlide() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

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
  }, []);

  return (
    <section id="hero" className="hero" aria-label="Главный видео-слайд">
      <video
        ref={videoRef}
        className="hero__video"
        src={HERO_VIDEO_SRC}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
      />
    </section>
  );
}
