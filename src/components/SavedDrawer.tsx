import { useEffect } from 'react';
import { Trash2, X } from 'lucide-react';
import { JewelryItem } from '../data/products';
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
    <div className="saved-drawer" role="dialog" aria-modal="true" aria-label="Избранные изделия" onClick={onClose}>
      <aside className="saved-drawer__panel" onClick={(e) => e.stopPropagation()}>
        <header className="saved-drawer__header">
          <div>
            <span className="saved-drawer__eyebrow">Ваша подборка</span>
            <h3 className="saved-drawer__title">Избранное ({items.length})</h3>
          </div>
          <button
            type="button"
            className="saved-drawer__close"
            onClick={onClose}
            aria-label="Закрыть избранное"
          >
            <X size={18} strokeWidth={1.4} />
          </button>
        </header>

        <div className="saved-drawer__list">
          {items.length === 0 ? (
            <div className="saved-drawer__empty">
              <p>Вы пока не добавили украшения в избранное.</p>
              <span>Отмечайте понравившиеся изделия, чтобы подготовить подборку к примерке в бутике.</span>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="saved-drawer__item">
                <button
                  type="button"
                  className="saved-drawer__thumb-btn"
                  onClick={() => {
                    onClose();
                    onSelectItem(item);
                  }}
                >
                  <img src={item.image} alt={item.name} className="saved-drawer__thumb" />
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
                    {item.name}
                  </button>
                  <span className="saved-drawer__item-meta">
                    {item.categoryLabel} · Арт. {item.article}
                  </span>
                </div>
                <button
                  type="button"
                  className="saved-drawer__remove"
                  onClick={() => onRemove(item.id)}
                  aria-label={`Удалить ${item.name}`}
                >
                  <Trash2 size={15} strokeWidth={1.4} />
                </button>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <footer className="saved-drawer__footer">
            <button
              type="button"
              className="btn btn--primary-dark saved-drawer__cta"
              onClick={() => onBookSelection(items)}
            >
              Записаться на примерку
            </button>
          </footer>
        )}
      </aside>
    </div>
  );
}
