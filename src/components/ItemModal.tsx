import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Heart, Sparkles, X } from 'lucide-react';
import { BOUTIQUE_INFO, JewelryItem } from '../data/products';
import { useLanguage } from '../i18n/LanguageContext';
import './ItemModal.css';

interface ItemModalProps {
  item: JewelryItem | null;
  isSaved: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onToggleSave: (id: string) => void;
  onInquire: (item: JewelryItem) => void;
}

export function ItemModal({
  item,
  isSaved,
  onClose,
  onPrev,
  onNext,
  onToggleSave,
  onInquire,
}: ItemModalProps) {
  const { lang, t } = useLanguage();
  const [activeView, setActiveView] = useState<'piece' | 'model' | 'video'>('piece');

  useEffect(() => {
    setActiveView('piece');
  }, [item?.id]);

  useEffect(() => {
    if (!item) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [item, onClose, onPrev, onNext]);

  if (!item) return null;

  const hasExtraViews = Boolean(item.modelImage || item.video);
  const activeImg = activeView === 'model' && item.modelImage ? item.modelImage : item.image;
  const displayName = lang === 'ru' ? item.name : item.nameEn;
  const displayCat = lang === 'ru' ? item.categoryLabel : item.categoryLabelEn;
  const displayDesc = lang === 'ru' ? item.description : item.descriptionEn;
  const displayMetal = lang === 'ru' ? item.metal : item.metalEn;
  const displayStone =
    lang === 'ru' ? item.stone : item.stoneEn || t.catalog.stones[item.stone] || item.stone;
  const displayFinish = lang === 'ru' ? item.finish : item.finishEn;
  const salonName = lang === 'ru' ? BOUTIQUE_INFO.salonName : BOUTIQUE_INFO.salonNameEn;
  const complex = lang === 'ru' ? BOUTIQUE_INFO.complex : BOUTIQUE_INFO.complexEn;
  const address = lang === 'ru' ? BOUTIQUE_INFO.addressFull : BOUTIQUE_INFO.addressFullEn;

  return (
    <div
      className="item-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="item-modal-title"
      onClick={onClose}
    >
      <div className="item-modal__panel" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="item-modal__close"
          onClick={onClose}
          aria-label={t.modal.closeAria}
        >
          <X size={19} strokeWidth={1.6} />
        </button>

        <div className="item-modal__media">
          {activeView === 'video' && item.video ? (
            <video
              key={item.video}
              src={item.video}
              className="item-modal__img item-modal__img--model"
              autoPlay
              loop
              muted
              playsInline
              controls
            />
          ) : (
            <img
              src={activeImg}
              alt={displayName}
              className={`item-modal__img ${
                activeView === 'model' && item.modelImage ? 'item-modal__img--model' : ''
              }`}
            />
          )}

          {hasExtraViews && (
            <div className="item-modal__views" role="tablist" aria-label={t.modal.viewToggleAria}>
              <button
                type="button"
                role="tab"
                aria-selected={activeView === 'piece'}
                className={`item-modal__view-btn ${activeView === 'piece' ? 'is-active' : ''}`}
                onClick={() => setActiveView('piece')}
              >
                {t.modal.viewPiece}
              </button>
              {item.modelImage && (
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeView === 'model'}
                  className={`item-modal__view-btn ${activeView === 'model' ? 'is-active' : ''}`}
                  onClick={() => setActiveView('model')}
                >
                  {t.modal.viewModel}
                </button>
              )}
              {item.video && (
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeView === 'video'}
                  className={`item-modal__view-btn ${activeView === 'video' ? 'is-active' : ''}`}
                  onClick={() => setActiveView('video')}
                >
                  {t.modal.viewVideo}
                </button>
              )}
            </div>
          )}

          <div className="item-modal__nav">
            <button
              type="button"
              className="item-modal__nav-btn"
              onClick={onPrev}
              aria-label={t.modal.prevAria}
            >
              <ChevronLeft size={18} strokeWidth={1.6} />
            </button>
            <button
              type="button"
              className="item-modal__nav-btn"
              onClick={onNext}
              aria-label={t.modal.nextAria}
            >
              <ChevronRight size={18} strokeWidth={1.6} />
            </button>
          </div>
        </div>

        <div className="item-modal__body">
          <div className="item-modal__meta-top">
            <span className="item-modal__cat">
              {item.collection} · {displayCat}
            </span>
            <span className="item-modal__article">
              {t.catalog.articleShort} {item.article}
            </span>
          </div>

          <h3 id="item-modal-title" className="item-modal__title">
            {displayName}
          </h3>

          <div className="editorial-rule" />

          <p className="item-modal__desc">{displayDesc}</p>

          <dl className="item-modal__specs">
            <div className="item-modal__spec-row">
              <dt>{t.modal.specStones}</dt>
              <dd>{displayStone}</dd>
            </div>
            <div className="item-modal__spec-row">
              <dt>{t.modal.specMetal}</dt>
              <dd>{displayMetal}</dd>
            </div>
            <div className="item-modal__spec-row">
              <dt>{t.modal.specDetails}</dt>
              <dd>{displayFinish}</dd>
            </div>
          </dl>

          <div className="item-modal__actions">
            <button
              type="button"
              className="btn btn--primary item-modal__cta"
              onClick={() => onInquire(item)}
            >
              <Sparkles size={15} strokeWidth={1.6} />
              <span>{t.modal.inquireCta}</span>
            </button>

            <button
              type="button"
              className={`btn btn--outline item-modal__fav ${isSaved ? 'is-saved' : ''}`}
              onClick={() => onToggleSave(item.id)}
              aria-pressed={isSaved}
            >
              <Heart size={15} strokeWidth={1.6} fill={isSaved ? 'currentColor' : 'none'} />
              <span>{isSaved ? t.modal.saved : t.modal.save}</span>
            </button>
          </div>

          <p className="item-modal__note">{t.modal.fittingNote(salonName, complex, address)}</p>
        </div>
      </div>
    </div>
  );
}
