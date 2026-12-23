import { useState } from 'react';
import { Check, Clock, Copy, ExternalLink, MapPin, Navigation, TrainFront } from 'lucide-react';
import { BOUTIQUE_INFO } from '../data/products';
import { DynamicBoutiqueMap } from './DynamicBoutiqueMap';
import './MapSection.css';

export function MapSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    const fullText = `${BOUTIQUE_INFO.salonName}, ${BOUTIQUE_INFO.complex}, ${BOUTIQUE_INFO.addressFull}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const { lat, lon } = BOUTIQUE_INFO.coordinates;

  return (
    <section id="map" className="map-section section-seam">
      <div className="container">
        <header className="map-section__header reveal">
          <div className="map-section__header-left">
            <span className="section-kicker">03 / Карта</span>
            <h2 className="section-title">Ждём вас в салоне</h2>
          </div>
          <p className="section-lead map-section__lead">
            {BOUTIQUE_INFO.salonName} в {BOUTIQUE_INFO.complex} — приходите примерить
            коллекцию лично и подобрать идеальный подарок.
          </p>
        </header>

        <div className="brand-rule map-section__rule" />

        <div className="map-section__grid reveal">
          {/* Left Architectural Info Card */}
          <div className="map-card">
            <div className="map-card__group">
              <span className="map-card__label">{BOUTIQUE_INFO.salonName}</span>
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
                    Примерка и фирменная упаковка {BOUTIQUE_INFO.brandName}
                  </span>
                </div>
              </div>

              <div className="map-card__row">
                <MapPin size={17} strokeWidth={1.35} className="map-card__icon" />
                <div>
                  <span className="map-card__row-title">Удобный подъезд и парковка ТЦ</span>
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
                className="btn btn--tiffany map-card__btn-main"
              >
                <Navigation size={14} strokeWidth={1.5} />
                <span>Маршрут в Яндекс Картах</span>
              </a>

              <div className="map-card__secondary-row">
                <button
                  type="button"
                  className="btn btn--gold-outline map-card__btn-sub"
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
                  href={BOUTIQUE_INFO.yandexMapsOpenUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--gold-outline map-card__btn-sub"
                >
                  <span>Яндекс</span>
                  <ExternalLink size={13} strokeWidth={1.4} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Ad-Free Interactive Dark Map (supports Yandex JS API 3.0 key + instant free interactive mode) */}
          <div className="map-stage">
            <div className="map-stage__offset" aria-hidden="true" />
            <div className="map-stage__tiffany-tick" aria-hidden="true" />
            <div className="map-stage__frame">
              <DynamicBoutiqueMap />

              <div className="map-stage__pill">
                <span className="map-stage__dot" />
                <span>ROBERTO BRAVO · просп. Вернадского, 6</span>
              </div>

              <a
                href={BOUTIQUE_INFO.yandexMapsOpenUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="map-stage__open-link"
              >
                <span>Открыть в Яндекс Картах</span>
                <ExternalLink size={12} strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
