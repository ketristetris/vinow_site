import { useState } from 'react';
import { Check, Clock, Copy, ExternalLink, MapPin, Navigation, TrainFront } from 'lucide-react';
import { BOUTIQUE_INFO } from '../data/products';
import { useLanguage } from '../i18n/LanguageContext';
import { DynamicBoutiqueMap } from './DynamicBoutiqueMap';
import './MapSection.css';

export function MapSection() {
  const { lang, t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const salonName = lang === 'ru' ? BOUTIQUE_INFO.salonName : BOUTIQUE_INFO.salonNameEn;
  const addressFull = lang === 'ru' ? BOUTIQUE_INFO.addressFull : BOUTIQUE_INFO.addressFullEn;
  const complex = lang === 'ru' ? BOUTIQUE_INFO.complex : BOUTIQUE_INFO.complexEn;
  const metroPrimary = lang === 'ru' ? BOUTIQUE_INFO.metroPrimary : BOUTIQUE_INFO.metroPrimaryEn;
  const metroSecondary =
    lang === 'ru' ? BOUTIQUE_INFO.metroSecondary : BOUTIQUE_INFO.metroSecondaryEn;
  const hours = lang === 'ru' ? BOUTIQUE_INFO.hours : BOUTIQUE_INFO.hoursEn;

  const handleCopyAddress = async () => {
    const fullText = `${salonName}, ${complex}, ${addressFull}`;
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
    <section id="map" className="map-section">
      <div className="container">
        <header className="map-section__header reveal">
          <h2 className="section-title">{t.map.title}</h2>
          <p className="section-lead map-section__lead">{t.map.lead(salonName, complex)}</p>
        </header>

        <div className="brand-rule map-section__rule" />

        <div className="map-section__grid reveal">
          {/* Left Dark Boutique Card (separated by surface tone & depth, zero sharp borders) */}
          <div className="map-card">
            <div className="map-card__group">
              <h3 className="map-card__address">{addressFull}</h3>
              <span className="map-card__sub">
                {salonName} · {complex}
              </span>
            </div>

            <div className="brand-rule" />

            <div className="map-card__rows">
              <div className="map-card__row">
                <TrainFront size={17} strokeWidth={1.5} className="map-card__icon" />
                <div>
                  <span className="map-card__row-title">{metroPrimary}</span>
                  <span className="map-card__row-sub">{metroSecondary}</span>
                </div>
              </div>

              <div className="map-card__row">
                <Clock size={17} strokeWidth={1.5} className="map-card__icon" />
                <div>
                  <span className="map-card__row-title">{hours}</span>
                  <span className="map-card__row-sub">
                    {t.map.packagingNote(BOUTIQUE_INFO.brandName)}
                  </span>
                </div>
              </div>

              <div className="map-card__row">
                <MapPin size={17} strokeWidth={1.5} className="map-card__icon" />
                <div>
                  <span className="map-card__row-title">{t.map.parkingTitle}</span>
                  <span className="map-card__row-sub">
                    {t.map.coordsLabel}: {lat.toFixed(6)}, {lon.toFixed(6)}
                  </span>
                </div>
              </div>
            </div>

            <div className="map-card__actions">
              <a
                href={BOUTIQUE_INFO.yandexMapsRouteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary map-card__btn-main"
              >
                <Navigation size={15} strokeWidth={1.6} />
                <span>{t.map.routeCta}</span>
              </a>

              <div className="map-card__secondary-row">
                <button
                  type="button"
                  className="btn btn--outline map-card__btn-sub"
                  onClick={handleCopyAddress}
                >
                  {copied ? (
                    <>
                      <Check size={14} strokeWidth={1.8} />
                      <span>{t.map.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} strokeWidth={1.55} />
                      <span>{t.map.copyAddress}</span>
                    </>
                  )}
                </button>

                <a
                  href={BOUTIQUE_INFO.yandexMapsOpenUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--outline map-card__btn-sub"
                >
                  <span>{t.map.yandexBtn}</span>
                  <ExternalLink size={14} strokeWidth={1.55} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Dark Interactive Map */}
          <div className="map-stage">
            <div className="map-stage__frame">
              <DynamicBoutiqueMap />

              <div className="map-stage__pill">
                <span className="map-stage__dot" />
                <span>{t.map.pillText}</span>
              </div>

              <a
                href={BOUTIQUE_INFO.yandexMapsOpenUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="map-stage__open-link"
              >
                <span>{t.map.openYandex}</span>
                <ExternalLink size={13} strokeWidth={1.6} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
