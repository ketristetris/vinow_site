import { useEffect, useState } from 'react';
import { ArrowDownRight, ChevronRight } from 'lucide-react';
import { BOUTIQUE_INFO, JewelryItem } from '../data/products';
import { ButterflyWave } from './BrandMarks';
import './HeroSlide.css';

interface HeroSlideProps {
  featuredItems: JewelryItem[];
  onSelectItem: (item: JewelryItem) => void;
}

export function HeroSlide({ featuredItems, onSelectItem }: HeroSlideProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || featuredItems.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % featuredItems.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [paused, featuredItems.length]);

  const current = featuredItems[activeIndex] ?? featuredItems[0];

  return (
    <section id="hero" className="hero">
      <div className="container hero__grid">
        {/* Left: Editorial brand statement */}
        <div className="hero__copy">
          <div className="hero__kicker">
            <span className="section-kicker hero__kicker-text">
              Ювелирная коллекция · Серебро 925°
            </span>
          </div>

          <h1 className="hero__title">
            Фокус на Вас{' '}
            <span className="hero__title-accent">и Вашу красоту</span>
          </h1>

          <p className="hero__subtitle">
            Лаконичные украшения из серебра 925 пробы с родиевым покрытием — деликатные
            силуэты бабочек, звёзд и чистой геометрии, созданные для вашего ритма жизни.
          </p>

          <div className="hero__actions">
            <a href="#collection" className="btn btn--primary-dark">
              <span>Смотреть изделия</span>
              <ArrowDownRight size={15} strokeWidth={1.5} />
            </a>
            <a href="#map" className="btn btn--ghost-dark">
              <span>Бутик в Москве</span>
            </a>
          </div>

          <div className="hero__meta">
            <div className="hero__meta-item">
              <span className="hero__meta-label">Материал</span>
              <span className="hero__meta-val">Серебро 925°</span>
            </div>
            <div className="hero__meta-sep" />
            <div className="hero__meta-item">
              <span className="hero__meta-label">Коллекция</span>
              <span className="hero__meta-val">19 изделий</span>
            </div>
            <div className="hero__meta-sep" />
            <div className="hero__meta-item">
              <span className="hero__meta-label">Бутик</span>
              <span className="hero__meta-val">{BOUTIQUE_INFO.established}</span>
            </div>
          </div>

          <ButterflyWave tone="gold-bronze" className="hero__wave" />
        </div>

        {/* Right: Framed interactive lookbook portrait */}
        <div
          className="hero__showcase"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="hero__frame-outer">
            <div className="hero__frame-offset" aria-hidden="true" />

            <button
              type="button"
              className="hero__portrait"
              onClick={() => onSelectItem(current)}
              aria-label={`Подробнее: ${current.name}`}
            >
              {featuredItems.map((item, idx) => (
                <img
                  key={item.id}
                  src={item.image}
                  alt={item.name}
                  width={900}
                  height={1200}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  fetchPriority={idx === 0 ? 'high' : 'low'}
                  decoding="async"
                  className={`hero__portrait-img ${idx === activeIndex ? 'is-active' : ''}`}
                />
              ))}
              <span className="hero__portrait-hint">
                <span>Рассмотреть</span>
                <ChevronRight size={14} strokeWidth={1.5} />
              </span>
            </button>
          </div>

          {/* Caption & slide selector below the frame (zero text overlap on image) */}
          <div className="hero__caption">
            <div className="hero__caption-text">
              <span className="hero__caption-cat">{current.categoryLabel}</span>
              <button
                type="button"
                className="hero__caption-name"
                onClick={() => onSelectItem(current)}
              >
                {current.name}
              </button>
            </div>

            <div className="hero__switcher" role="tablist" aria-label="Выбор украшения">
              {featuredItems.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={item.name}
                  className={`hero__dot ${idx === activeIndex ? 'is-active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                >
                  <span>0{idx + 1}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom scroll cue */}
      <a href="#collection" className="hero__scroll-cue" aria-label="Перейти к коллекции изделий">
        <span className="hero__scroll-text">Листайте вниз</span>
        <span className="hero__scroll-line" />
      </a>
    </section>
  );
}
