import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Heart, LayoutGrid, Rows3 } from 'lucide-react';
import { CATEGORIES, JEWELRY_ITEMS, JewelryCategory, JewelryItem } from '../data/products';
import { ButterflyWave } from './BrandMarks';
import './CollectionSection.css';

interface CollectionSectionProps {
  savedIds: Set<string>;
  onToggleSave: (id: string) => void;
  onSelectItem: (item: JewelryItem) => void;
}

export function CollectionSection({
  savedIds,
  onToggleSave,
  onSelectItem,
}: CollectionSectionProps) {
  const [activeCategory, setActiveCategory] = useState<JewelryCategory>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'ribbon'>('grid');
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [ribbonProgress, setRibbonProgress] = useState(0);
  const ribbonRef = useRef<HTMLDivElement | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return JEWELRY_ITEMS;
    return JEWELRY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const counts = useMemo(() => {
    const map: Record<JewelryCategory, number> = {
      all: JEWELRY_ITEMS.length,
      necklaces: 0,
      earrings: 0,
      bracelets: 0,
      chains: 0,
    };
    for (const item of JEWELRY_ITEMS) {
      map[item.category] += 1;
    }
    return map;
  }, []);

  const updateRibbonState = useCallback(() => {
    const node = ribbonRef.current;
    if (!node || viewMode !== 'ribbon') return;
    const maxScroll = Math.max(0, node.scrollWidth - node.clientWidth);
    setCanScrollLeft(node.scrollLeft > 8);
    setCanScrollRight(node.scrollLeft < maxScroll - 8);
    setRibbonProgress(maxScroll > 0 ? Math.min(1, Math.max(0, node.scrollLeft / maxScroll)) : 1);
  }, [viewMode]);

  useEffect(() => {
    const node = ribbonRef.current;
    if (!node || viewMode !== 'ribbon') return;

    node.scrollTo({ left: 0 });
    const raf = window.requestAnimationFrame(updateRibbonState);
    node.addEventListener('scroll', updateRibbonState, { passive: true });
    window.addEventListener('resize', updateRibbonState, { passive: true });

    return () => {
      window.cancelAnimationFrame(raf);
      node.removeEventListener('scroll', updateRibbonState);
      window.removeEventListener('resize', updateRibbonState);
    };
  }, [viewMode, activeCategory, updateRibbonState]);

  const scrollRibbon = (direction: -1 | 1) => {
    const node = ribbonRef.current;
    if (!node) return;
    const firstCard = node.querySelector<HTMLElement>('.jewelry-card');
    const step = firstCard ? firstCard.offsetWidth + 28 : Math.min(node.clientWidth * 0.75, 420);
    node.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  return (
    <section id="collection" className="collection">
      <div className="container">
        {/* Editorial Section Header */}
        <header className="collection__header reveal">
          <div className="collection__header-left">
            <span className="section-kicker">02 / Изделия</span>
            <h2 className="section-title collection__title">Коллекция украшений</h2>
          </div>
          <p className="section-lead collection__lead">
            Выверенная простота форм и благородное сияние серебра 925° пробы. Нажмите на
            любое изделие, чтобы рассмотреть детали или забронировать его в бутике.
          </p>
        </header>

        <div className="brand-rule collection__rule" />

        {/* Filter Bar + Grid/Ribbon View Switcher */}
        <div className="collection__controls reveal">
          <div className="collection__tabs" role="tablist" aria-label="Категории украшений">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={`collection__tab ${activeCategory === cat.id ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                <span>{cat.label}</span>
                <span className="collection__tab-count">{counts[cat.id]}</span>
              </button>
            ))}
          </div>

          <div className="collection__view-controls">
            <div className="collection__mode-switch" role="group" aria-label="Режим отображения">
              <button
                type="button"
                className={`collection__mode-btn ${viewMode === 'grid' ? 'is-active' : ''}`}
                onClick={() => setViewMode('grid')}
                title="Галерея сеткой"
                aria-label="Галерея сеткой"
              >
                <LayoutGrid size={15} strokeWidth={1.4} />
                <span>Сетка</span>
              </button>
              <button
                type="button"
                className={`collection__mode-btn ${viewMode === 'ribbon' ? 'is-active' : ''}`}
                onClick={() => setViewMode('ribbon')}
                title="Горизонтальный скролл"
                aria-label="Горизонтальный скролл"
              >
                <Rows3 size={15} strokeWidth={1.4} />
                <span>Лента</span>
              </button>
            </div>
          </div>
        </div>

        {/* Product Showcase (Grid or Horizontal Lookbook Ribbon with Side Arrows) */}
        <div className={`collection__stage ${viewMode === 'ribbon' ? 'collection__stage--ribbon' : ''}`}>
          {viewMode === 'ribbon' && (
            <>
              <button
                type="button"
                className="collection__side-arrow collection__side-arrow--prev"
                onClick={() => scrollRibbon(-1)}
                disabled={!canScrollLeft}
                aria-label="Предыдущее изделие"
              >
                <ChevronLeft size={20} strokeWidth={1.4} />
              </button>

              <button
                type="button"
                className="collection__side-arrow collection__side-arrow--next"
                onClick={() => scrollRibbon(1)}
                disabled={!canScrollRight}
                aria-label="Следующее изделие"
              >
                <ChevronRight size={20} strokeWidth={1.4} />
              </button>
            </>
          )}

          <div
            ref={ribbonRef}
            className={`collection__list ${
              viewMode === 'ribbon' ? 'collection__list--ribbon' : 'collection__list--grid'
            }`}
          >
            {filteredItems.map((item, idx) => {
              const isSaved = savedIds.has(item.id);
              return (
                <article
                  key={item.id}
                  className="jewelry-card"
                  style={{ '--stagger': `${Math.min(idx, 8) * 55}ms` } as React.CSSProperties}
                >
                  <div className="jewelry-card__media-wrap">
                    <button
                      type="button"
                      className="jewelry-card__media"
                      onClick={() => onSelectItem(item)}
                      aria-label={`Открыть ${item.name}`}
                    >
                      <img
                        src={item.image}
                        alt={`${item.name} — ${item.metal}`}
                        width={900}
                        height={1200}
                        loading="lazy"
                        decoding="async"
                        className="jewelry-card__img"
                      />
                    </button>

                    <button
                      type="button"
                      className={`jewelry-card__save ${isSaved ? 'is-saved' : ''}`}
                      onClick={() => onToggleSave(item.id)}
                      aria-label={isSaved ? 'Убрать из избранного' : 'Добавить в избранное'}
                      aria-pressed={isSaved}
                    >
                      <Heart
                        size={15}
                        strokeWidth={1.5}
                        fill={isSaved ? 'currentColor' : 'none'}
                      />
                    </button>
                  </div>

                  <button
                    type="button"
                    className="jewelry-card__info"
                    onClick={() => onSelectItem(item)}
                  >
                    <div className="jewelry-card__text">
                      <h3 className="jewelry-card__name">{item.name}</h3>
                      <span className="jewelry-card__meta">
                        {item.categoryLabel} · Серебро 925°
                      </span>
                    </div>
                    <span className="jewelry-card__arrow" aria-hidden="true">
                      <ArrowUpRight size={15} strokeWidth={1.4} />
                    </span>
                  </button>
                </article>
              );
            })}
          </div>

          {viewMode === 'ribbon' && filteredItems.length > 1 && (
            <div className="collection__ribbon-progress" aria-hidden="true">
              <div
                className="collection__ribbon-progress-fill"
                style={{ width: `${Math.max(12, ribbonProgress * 100)}%` }}
              />
            </div>
          )}
        </div>

        {/* Delicate Brand Wave Closing Ornament */}
        <div className="collection__ornament" aria-hidden="true">
          <ButterflyWave tone="gold-bronze" className="collection__wave" />
        </div>
      </div>
    </section>
  );
}
