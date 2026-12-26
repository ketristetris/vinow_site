import { useEffect } from 'react';
import { Trash2, X } from 'lucide-react';
import { JewelryItem } from '../data/products';
import { useLanguage } from '../i18n/LanguageContext';
import './SavedDrawer.css';

interface SavedDrawerProps {
  open: boolean;
  items: JewelryItem[];
  onClose: () => void;
  onRemove: (id: string) => void;
  onSelectItem: (item: JewelryItem) => void;
  onBookSelection: (items: JewelryItem[]) => void;
}

export function SavedDrawer({
  open,
  items,
  onClose,
  onRemove,
  onSelectItem,
  onBookSelection,
}: SavedDrawerProps) {
  const { lang, t } = useLanguage();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="saved-drawer"
      role="dialog"
      aria-modal="true"
      aria-label={t.saved.dialogAria}
      onClick={onClose}
    >
      <aside className="saved-drawer__panel" onClick={(e) => e.stopPropagation()}>
        <header className="saved-drawer__header">
          <h3 className="saved-drawer__title">{t.saved.title(items.length)}</h3>
          <button
            type="button"
            className="saved-drawer__close"
            onClick={onClose}
            aria-label={t.saved.closeAria}
          >
            <X size={18} strokeWidth={1.6} />
          </button>
        </header>

        <div className="saved-drawer__list">
          {items.length === 0 ? (
            <div className="saved-drawer__empty">
              <p>{t.saved.emptyTitle}</p>
              <span>{t.saved.emptyText}</span>
            </div>
          ) : (
            items.map((item) => {
              const displayName = lang === 'ru' ? item.name : item.nameEn;
              const displayCat = lang === 'ru' ? item.categoryLabel : item.categoryLabelEn;
              return (
                <div key={item.id} className="saved-drawer__item">
                  <button
                    type="button"
                    className="saved-drawer__thumb-btn"
                    onClick={() => {
                      onClose();
                      onSelectItem(item);
                    }}
                  >
                    <img src={item.image} alt={displayName} className="saved-drawer__thumb" />
                  </button>
                  <div className="saved-drawer__item-info">
                    <button
                      type="button"
                      className="saved-drawer__item-name"
                      onClick={() => {
                        onClose();
                        onSelectItem(item);
                      }}
                    >
                      {displayName}
                    </button>
                    <span className="saved-drawer__item-meta">
                      {displayCat} · {t.catalog.articleShort} {item.article}
                    </span>
                  </div>
                  <button
                    type="button"
                    className="saved-drawer__remove"
                    onClick={() => onRemove(item.id)}
                    aria-label={t.saved.removeAria(displayName)}
                  >
                    <Trash2 size={15} strokeWidth={1.6} />
                  </button>
                </div>
              );
            })
          )}
        </div>

        {items.length > 0 && (
          <footer className="saved-drawer__footer">
            <button
              type="button"
              className="btn btn--primary saved-drawer__cta"
              onClick={() => onBookSelection(items)}
            >
              {t.saved.bookCta}
            </button>
          </footer>
        )}
      </aside>
    </div>
  );
}
