import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Heart, Sparkles, X } from 'lucide-react';
import { BOUTIQUE_INFO, JewelryItem } from '../data/products';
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
  const [showModel, setShowModel] = useState(false);

  useEffect(() => {
    setShowModel(false);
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

  const activeImg = showModel && item.modelImage ? item.modelImage : item.image;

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
          aria-label="Закрыть окно"
        >
          <X size={19} strokeWidth={1.4} />
        </button>

        <div className="item-modal__media">
          <img
            src={activeImg}
            alt={item.name}
            className={`item-modal__img ${showModel && item.modelImage ? 'item-modal__img--model' : ''}`}
          />

          {item.modelImage && (
            <div className="item-modal__views" role="tablist" aria-label="Ракурс изделия">
              <button
                type="button"
                role="tab"
                aria-selected={!showModel}
                className={`item-modal__view-btn ${!showModel ? 'is-active' : ''}`}
                onClick={() => setShowModel(false)}
              >
                Изделие
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={showModel}
                className={`item-modal__view-btn ${showModel ? 'is-active' : ''}`}
                onClick={() => setShowModel(true)}
              >
                На модели
              </button>
            </div>
          )}

          <div className="item-modal__nav">
            <button
              type="button"
              className="item-modal__nav-btn"
              onClick={onPrev}
              aria-label="Предыдущее украшение"
            >
              <ChevronLeft size={18} strokeWidth={1.4} />
            </button>
            <button
              type="button"
              className="item-modal__nav-btn"
              onClick={onNext}
              aria-label="Следующее украшение"
            >
              <ChevronRight size={18} strokeWidth={1.4} />
            </button>
          </div>
        </div>

        <div className="item-modal__body">
          <div className="item-modal__meta-top">
            <span className="item-modal__cat">
              {item.collection} · {item.categoryLabel}
            </span>
            <span className="item-modal__article">Арт. {item.article}</span>
          </div>

          <h3 id="item-modal-title" className="item-modal__title">
            {item.name}
          </h3>

          <div className="brand-rule" />

          <p className="item-modal__desc">{item.description}</p>

          <dl className="item-modal__specs">
            <div className="item-modal__spec-row">
              <dt>Вставки</dt>
              <dd>{item.stone}</dd>
            </div>
            <div className="item-modal__spec-row">
              <dt>Металл</dt>
              <dd>{item.metal}</dd>
            </div>
            <div className="item-modal__spec-row">
              <dt>Детали</dt>
              <dd>{item.finish}</dd>
            </div>
          </dl>

          <div className="item-modal__actions">
            <button
              type="button"
              className="btn btn--tiffany item-modal__cta"
              onClick={() => onInquire(item)}
            >
              <Sparkles size={14} strokeWidth={1.5} />
              <span>Уточнить наличие</span>
            </button>

            <button
              type="button"
              className={`btn btn--gold-outline item-modal__fav ${isSaved ? 'is-saved' : ''}`}
              onClick={() => onToggleSave(item.id)}
              aria-pressed={isSaved}
            >
              <Heart size={15} strokeWidth={1.5} fill={isSaved ? 'currentColor' : 'none'} />
              <span>{isSaved ? 'В избранном' : 'Сохранить'}</span>
            </button>
          </div>

          <p className="item-modal__note">
            Примерка доступна ежедневно: {BOUTIQUE_INFO.salonName}, {BOUTIQUE_INFO.complex},{' '}
            {BOUTIQUE_INFO.addressFull}.
          </p>
        </div>
      </div>
    </div>
  );
}
