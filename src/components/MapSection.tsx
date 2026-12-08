import { useEffect, useRef, useState } from 'react';
import { Check, Clock, Copy, ExternalLink, MapPin, Navigation, TrainFront } from 'lucide-react';
import { BOUTIQUE_INFO } from '../data/products';
import './MapSection.css';

type MapProvider = 'osm' | 'yandex';

export function MapSection() {
  const [copied, setCopied] = useState(false);
  const [shouldLoadMap, setShouldLoadMap] = useState(false);
  const [provider, setProvider] = useState<MapProvider>('osm');
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !('IntersectionObserver' in window)) {
      setShouldLoadMap(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldLoadMap(true);
          obs.disconnect();
        }
      },
      { rootMargin: '420px 0px' },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(BOUTIQUE_INFO.addressFull);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const { lat, lon } = BOUTIQUE_INFO.coordinates;
  const osmEmbedSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${(lon - 0.0085).toFixed(5)}%2C${(lat - 0.0045).toFixed(5)}%2C${(lon + 0.0085).toFixed(5)}%2C${(lat + 0.0045).toFixed(5)}&layer=mapnik&marker=${lat}%2C${lon}`;
  const yandexWidgetSrc = `https://yandex.ru/map-widget/v1/?ll=${lon}%2C${lat}&z=16&pt=${lon}%2C${lat}%2Cpm2brm`;

  return (
    <section id="map" ref={sectionRef} className="map-section">
      <div className="container">
        <header className="map-section__header reveal">
          <div className="map-section__header-left">
            <span className="section-kicker">03 / Карта</span>
            <h2 className="section-title">Ждём вас в бутике</h2>
          </div>
          <p className="section-lead map-section__lead">
            Уютное пространство VINOW в ЖК «Мосфильмовский» — приходите примерить
            коллекцию лично и подобрать идеальный подарок.
          </p>
        </header>

        <div className="brand-rule map-section__rule" />

        <div className="map-section__grid reveal">
          {/* Left Architectural Info Card */}
          <div className="map-card">
            <div className="map-card__group">
              <span className="map-card__label">Адрес бутика</span>
              <p className="map-card__address">{BOUTIQUE_INFO.addressFull}</p>
              <span className="map-card__sub">{BOUTIQUE_INFO.complex}</span>
            </div>

            <div className="brand-rule" />

            <div className="map-card__rows">
              <div className="map-card__row">
                <TrainFront size={17} strokeWidth={1.35} className="map-card__icon" />
                <div>
                  <span className="map-card__row-title">{BOUTIQUE_INFO.metroPrimary}</span>
                  <span className="map-card__row-sub">{BOUTIQUE_INFO.metroSecondary}</span>
                </div>
              </div>

              <div className="map-card__row">
                <Clock size={17} strokeWidth={1.35} className="map-card__icon" />
                <div>
                  <span className="map-card__row-title">{BOUTIQUE_INFO.hours}</span>
                  <span className="map-card__row-sub">
                    Примерка и фирменная упаковка VINOW
                  </span>
                </div>
              </div>

              <div className="map-card__row">
                <MapPin size={17} strokeWidth={1.35} className="map-card__icon" />
                <div>
                  <span className="map-card__row-title">Удобный подъезд и парковка</span>
                  <span className="map-card__row-sub">
                    Координаты: {lat.toFixed(6)}, {lon.toFixed(6)}
                  </span>
                </div>
              </div>
            </div>

            <div className="map-card__actions">
              <a
                href={BOUTIQUE_INFO.yandexMapsRouteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary-dark map-card__btn-main"
              >
                <Navigation size={14} strokeWidth={1.5} />
                <span>Построить маршрут</span>
              </a>

              <div className="map-card__secondary-row">
                <button
                  type="button"
                  className="btn btn--ghost-dark map-card__btn-sub"
                  onClick={handleCopyAddress}
                >
                  {copied ? (
                    <>
                      <Check size={14} strokeWidth={1.6} />
                      <span>Скопировано</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} strokeWidth={1.4} />
                      <span>Скопировать адрес</span>
                    </>
                  )}
                </button>

                <a
                  href={BOUTIQUE_INFO.twoGisUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--ghost-dark map-card__btn-sub"
                >
                  <span>2ГИС</span>
                  <ExternalLink size={13} strokeWidth={1.4} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Framed Interactive Map */}
          <div className="map-stage">
            <div className="map-stage__offset" aria-hidden="true" />
            <div className="map-stage__frame">
              {shouldLoadMap && (
                <iframe
                  key={provider}
                  title="Карта расположения бутика VINOW JEWELRY — Москва, ул. Мосфильмовская, 88 к. 2, стр. 4"
                  src={provider === 'osm' ? osmEmbedSrc : yandexWidgetSrc}
                  className={`map-stage__iframe ${provider === 'osm' ? 'map-stage__iframe--toned' : ''}`}
                  allowFullScreen
                />
              )}

              <div className="map-stage__pill">
                <span className="map-stage__dot" />
                <span>VINOW · Мосфильмовская, 88 к. 2, стр. 4</span>
              </div>

              <div className="map-stage__controls">
                <div className="map-stage__switch" role="group" aria-label="Слой карты">
                  <button
                    type="button"
                    className={`map-stage__switch-btn ${provider === 'osm' ? 'is-active' : ''}`}
                    onClick={() => setProvider('osm')}
                  >
                    Схема
                  </button>
                  <button
                    type="button"
                    className={`map-stage__switch-btn ${provider === 'yandex' ? 'is-active' : ''}`}
                    onClick={() => setProvider('yandex')}
                  >
                    Яндекс
                  </button>
                </div>

                <a
                  href={BOUTIQUE_INFO.yandexMapsOpenUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="map-stage__open-link"
                >
                  <span>Открыть карту</span>
                  <ExternalLink size={12} strokeWidth={1.5} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
