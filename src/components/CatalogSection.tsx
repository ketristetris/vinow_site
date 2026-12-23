import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Check, ChevronDown, RotateCcw } from 'lucide-react';
import {
  AvailabilityStatus,
  CATEGORIES,
  COLLECTIONS,
  JEWELRY_ITEMS,
  JewelryCategory,
  JewelryCollection,
  JewelryItem,
  JewelryStone,
  STONES,
} from '../data/products';
import './CatalogSection.css';

type DropdownKey = 'availability' | 'category' | 'stone' | 'collection' | 'metal' | 'sort';
type SortMode = 'popular' | 'name-asc' | 'article';
type CategoryValue = Exclude<JewelryCategory, 'all'>;

interface CatalogSectionProps {
  onSelectItem: (item: JewelryItem) => void;
  onInquireBoutique: () => void;
}

const INITIAL_BATCH = 12;

/** Delicate gold line-art category icons mirroring Parure Atelier dropdowns */
function CategoryLineIcon({ category }: { category: CategoryValue }) {
  if (category === 'rings') {
    return (
      <svg viewBox="0 0 22 22" fill="none" className="pa-cat-icon" aria-hidden="true">
        <circle cx="11" cy="13" r="5.8" stroke="currentColor" strokeWidth="1.15" />
        <path
          d="M8.5 6.8 L11 4.2 L13.5 6.8 L11 8.4 Z"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (category === 'necklaces') {
    return (
      <svg viewBox="0 0 22 22" fill="none" className="pa-cat-icon" aria-hidden="true">
        <path
          d="M4.5 4.5 C5 11.5, 8 15, 11 15 C14 15, 17 11.5, 17.5 4.5"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <path
          d="M11 15 L13.2 17.8 L11 20.2 L8.8 17.8 Z"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (category === 'earrings') {
    return (
      <svg viewBox="0 0 22 22" fill="none" className="pa-cat-icon" aria-hidden="true">
        <circle cx="8" cy="5.5" r="2" stroke="currentColor" strokeWidth="1.15" />
        <path d="M8 7.5 V17.5" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" />
        <circle cx="14.5" cy="5.5" r="2" stroke="currentColor" strokeWidth="1.15" />
        <path d="M14.5 7.5 V15" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" />
        <circle cx="14.5" cy="17" r="1.4" stroke="currentColor" strokeWidth="1.15" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 22 22" fill="none" className="pa-cat-icon" aria-hidden="true">
      <ellipse cx="11" cy="11.5" rx="7.5" ry="5.5" stroke="currentColor" strokeWidth="1.15" />
      <path d="M11 5.2 L12.4 6.6 L11 8 L9.6 6.6 Z" fill="currentColor" />
    </svg>
  );
}

function StoneSwatch({ stone }: { stone: JewelryStone }) {
  const cls =
    stone === 'Голубые бриллианты'
      ? 'pa-stone-swatch pa-stone-swatch--blue'
      : stone === 'Белые бриллианты'
        ? 'pa-stone-swatch pa-stone-swatch--white'
        : 'pa-stone-swatch pa-stone-swatch--mix';
  return <span className={cls} aria-hidden="true" />;
}

export function CatalogSection({ onSelectItem, onInquireBoutique }: CatalogSectionProps) {
  const [openDropdown, setOpenDropdown] = useState<DropdownKey | null>(null);
  const [availability, setAvailability] = useState<'all' | AvailabilityStatus>('all');
  const [selectedCategories, setSelectedCategories] = useState<CategoryValue[]>([]);
  const [selectedStones, setSelectedStones] = useState<JewelryStone[]>([]);
  const [selectedCollections, setSelectedCollections] = useState<JewelryCollection[]>([]);
  const [metalOnlyWhiteGold, setMetalOnlyWhiteGold] = useState(false);
  const [sortMode, setSortMode] = useState<SortMode>('popular');
  const [visibleCount, setVisibleCount] = useState(INITIAL_BATCH);

  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!openDropdown) return;

    const handlePointerDown = (e: MouseEvent) => {
      if (barRef.current && !barRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenDropdown(null);
    };

    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKey);
    };
  }, [openDropdown]);

  const toggleInList = <T,>(list: T[], value: T): T[] =>
    list.includes(value) ? list.filter((x) => x !== value) : [...list, value];

  const hasActiveFilters =
    availability !== 'all' ||
    selectedCategories.length > 0 ||
    selectedStones.length > 0 ||
    selectedCollections.length > 0 ||
    metalOnlyWhiteGold;

  const resetFilters = () => {
    setAvailability('all');
    setSelectedCategories([]);
    setSelectedStones([]);
    setSelectedCollections([]);
    setMetalOnlyWhiteGold(false);
    setSortMode('popular');
    setVisibleCount(INITIAL_BATCH);
    setOpenDropdown(null);
  };

  const filteredItems = useMemo(() => {
    const base = JEWELRY_ITEMS.filter((item) => {
      if (availability !== 'all' && item.availability !== availability) return false;
      if (selectedCategories.length > 0 && !selectedCategories.includes(item.category)) return false;
      if (selectedStones.length > 0 && !selectedStones.includes(item.stone)) return false;
      if (selectedCollections.length > 0 && !selectedCollections.includes(item.collection)) return false;
      if (metalOnlyWhiteGold && !item.metal.toLowerCase().includes('белое золото')) return false;
      return true;
    });

    if (sortMode === 'name-asc') {
      return [...base].sort((a, b) => a.name.localeCompare(b.name, 'ru'));
    }
    if (sortMode === 'article') {
      return [...base].sort((a, b) => a.article.localeCompare(b.article));
    }
    return base;
  }, [availability, selectedCategories, selectedStones, selectedCollections, metalOnlyWhiteGold, sortMode]);

  const shownItems = hasActiveFilters ? filteredItems : filteredItems.slice(0, visibleCount);
  const remainingCount = Math.max(0, filteredItems.length - shownItems.length);

  const showBoutiqueFiller =
    !hasActiveFilters && remainingCount === 0 && shownItems.length % 4 === 3;

  const toggleDropdown = (key: DropdownKey) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  const sortLabels: Record<SortMode, string> = {
    popular: 'Популярные',
    'name-asc': 'По названию (А–Я)',
    article: 'По артикулу',
  };

  return (
    <section id="catalog" className="pa-catalog section-seam" aria-label="Каталог украшений">
      {/* Parure Atelier-inspired 64px sticky full-bleed filter & sort bar */}
      <div ref={barRef} className="pa-bar">
        <div className="pa-bar__inner">
          <div className="pa-bar__filters">
            {/* 1. НАЛИЧИЕ */}
            <div className="pa-dd">
              <button
                type="button"
                className={`pa-dd__trigger ${openDropdown === 'availability' ? 'is-open' : ''} ${
                  availability !== 'all' ? 'has-value' : ''
                }`}
                onClick={() => toggleDropdown('availability')}
                aria-expanded={openDropdown === 'availability'}
              >
                <span>Наличие</span>
                {availability !== 'all' && <span className="pa-dd__dot" />}
                <ChevronDown size={13} strokeWidth={1.5} className="pa-dd__chevron" />
              </button>

              {openDropdown === 'availability' && (
                <div className="pa-dd__menu" role="menu">
                  {(
                    [
                      { id: 'all', label: 'Все изделия' },
                      { id: 'in-stock', label: 'В наличии в салоне' },
                      { id: 'preorder', label: 'На заказ' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      role="menuitemradio"
                      aria-checked={availability === opt.id}
                      className={`pa-dd__option ${availability === opt.id ? 'is-selected' : ''}`}
                      onClick={() => {
                        setAvailability(opt.id);
                        setOpenDropdown(null);
                      }}
                    >
                      <span className="pa-dd__check">
                        {availability === opt.id && <Check size={11} strokeWidth={2.2} />}
                      </span>
                      <span>{opt.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 2. КАТЕГОРИЯ */}
            <div className="pa-dd">
              <button
                type="button"
                className={`pa-dd__trigger ${openDropdown === 'category' ? 'is-open' : ''} ${
                  selectedCategories.length > 0 ? 'has-value' : ''
                }`}
                onClick={() => toggleDropdown('category')}
                aria-expanded={openDropdown === 'category'}
              >
                <span>Категория</span>
                {selectedCategories.length > 0 && (
                  <span className="pa-dd__badge">{selectedCategories.length}</span>
                )}
                <ChevronDown size={13} strokeWidth={1.5} className="pa-dd__chevron" />
              </button>

              {openDropdown === 'category' && (
                <div className="pa-dd__menu pa-dd__menu--wide" role="menu">
                  {CATEGORIES.map((cat) => {
                    const active = selectedCategories.includes(cat.id);
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        role="menuitemcheckbox"
                        aria-checked={active}
                        className={`pa-dd__option ${active ? 'is-selected' : ''}`}
                        onClick={() =>
                          setSelectedCategories((prev) => toggleInList(prev, cat.id))
                        }
                      >
                        <span className="pa-dd__check">
                          {active && <Check size={11} strokeWidth={2.2} />}
                        </span>
                        <CategoryLineIcon category={cat.id} />
                        <span>{cat.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* 3. КАМЕНЬ */}
            <div className="pa-dd">
              <button
                type="button"
                className={`pa-dd__trigger ${openDropdown === 'stone' ? 'is-open' : ''} ${
                  selectedStones.length > 0 ? 'has-value' : ''
                }`}
                onClick={() => toggleDropdown('stone')}
                aria-expanded={openDropdown === 'stone'}
              >
                <span>Камень</span>
                {selectedStones.length > 0 && (
                  <span className="pa-dd__badge">{selectedStones.length}</span>
                )}
                <ChevronDown size={13} strokeWidth={1.5} className="pa-dd__chevron" />
              </button>

              {openDropdown === 'stone' && (
                <div className="pa-dd__menu pa-dd__menu--wide" role="menu">
                  {STONES.map((stone) => {
                    const active = selectedStones.includes(stone);
                    return (
                      <button
                        key={stone}
                        type="button"
                        role="menuitemcheckbox"
                        aria-checked={active}
                        className={`pa-dd__option ${active ? 'is-selected' : ''}`}
                        onClick={() => setSelectedStones((prev) => toggleInList(prev, stone))}
                      >
                        <span className="pa-dd__check">
                          {active && <Check size={11} strokeWidth={2.2} />}
                        </span>
                        <StoneSwatch stone={stone} />
                        <span>{stone}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* 4. КОЛЛЕКЦИЯ */}
            <div className="pa-dd">
              <button
                type="button"
                className={`pa-dd__trigger ${openDropdown === 'collection' ? 'is-open' : ''} ${
                  selectedCollections.length > 0 ? 'has-value' : ''
                }`}
                onClick={() => toggleDropdown('collection')}
                aria-expanded={openDropdown === 'collection'}
              >
                <span>Коллекция</span>
                {selectedCollections.length > 0 && (
                  <span className="pa-dd__badge">{selectedCollections.length}</span>
                )}
                <ChevronDown size={13} strokeWidth={1.5} className="pa-dd__chevron" />
              </button>

              {openDropdown === 'collection' && (
                <div className="pa-dd__menu" role="menu">
                  {COLLECTIONS.map((col) => {
                    const active = selectedCollections.includes(col);
                    return (
                      <button
                        key={col}
                        type="button"
                        role="menuitemcheckbox"
                        aria-checked={active}
                        className={`pa-dd__option ${active ? 'is-selected' : ''}`}
                        onClick={() =>
                          setSelectedCollections((prev) => toggleInList(prev, col))
                        }
                      >
                        <span className="pa-dd__check">
                          {active && <Check size={11} strokeWidth={2.2} />}
                        </span>
                        <span>{col}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* 5. МЕТАЛЛ */}
            <div className="pa-dd">
              <button
                type="button"
                className={`pa-dd__trigger ${openDropdown === 'metal' ? 'is-open' : ''} ${
                  metalOnlyWhiteGold ? 'has-value' : ''
                }`}
                onClick={() => toggleDropdown('metal')}
                aria-expanded={openDropdown === 'metal'}
              >
                <span>Металл</span>
                {metalOnlyWhiteGold && <span className="pa-dd__dot" />}
                <ChevronDown size={13} strokeWidth={1.5} className="pa-dd__chevron" />
              </button>

              {openDropdown === 'metal' && (
                <div className="pa-dd__menu" role="menu">
                  <button
                    type="button"
                    role="menuitemcheckbox"
                    aria-checked={metalOnlyWhiteGold}
                    className={`pa-dd__option ${metalOnlyWhiteGold ? 'is-selected' : ''}`}
                    onClick={() => setMetalOnlyWhiteGold((prev) => !prev)}
                  >
                    <span className="pa-dd__check">
                      {metalOnlyWhiteGold && <Check size={11} strokeWidth={2.2} />}
                    </span>
                    <span className="pa-metal-swatch" aria-hidden="true" />
                    <span>Белое золото 585°</span>
                  </button>
                </div>
              )}
            </div>

            <span className="pa-bar__divider" aria-hidden="true" />

            {/* 6. УПОРЯДОЧИТЬ */}
            <div className="pa-dd">
              <button
                type="button"
                className={`pa-dd__trigger ${openDropdown === 'sort' ? 'is-open' : ''} ${
                  sortMode !== 'popular' ? 'has-value' : ''
                }`}
                onClick={() => toggleDropdown('sort')}
                aria-expanded={openDropdown === 'sort'}
              >
                <span>Упорядочить</span>
                <ChevronDown size={13} strokeWidth={1.5} className="pa-dd__chevron" />
              </button>

              {openDropdown === 'sort' && (
                <div className="pa-dd__menu" role="menu">
                  {(['popular', 'name-asc', 'article'] as SortMode[]).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      role="menuitemradio"
                      aria-checked={sortMode === mode}
                      className={`pa-dd__option ${sortMode === mode ? 'is-selected' : ''}`}
                      onClick={() => {
                        setSortMode(mode);
                        setOpenDropdown(null);
                      }}
                    >
                      <span className="pa-dd__check">
                        {sortMode === mode && <Check size={11} strokeWidth={2.2} />}
                      </span>
                      <span>{sortLabels[mode]}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {hasActiveFilters && (
              <button type="button" className="pa-bar__reset" onClick={resetFilters}>
                <RotateCcw size={12} strokeWidth={1.5} />
                <span>Сбросить</span>
              </button>
            )}
          </div>

          <div className="pa-bar__count">
            Подобрано товаров <span>{filteredItems.length}</span>
          </div>
        </div>
      </div>

      {/* Parure Atelier Edge-to-Edge 4-Column Square Hairline Grid */}
      {shownItems.length === 0 ? (
        <div className="pa-empty">
          <p className="pa-empty__title">По выбранным параметрам изделий не найдено</p>
          <button type="button" className="btn btn--gold-outline" onClick={resetFilters}>
            Сбросить фильтры
          </button>
        </div>
      ) : (
        <div className="pa-grid">
          {shownItems.map((item) => (
            <article
              key={item.id}
              className={`pa-card ${item.modelImage ? 'pa-card--has-model' : ''}`}
            >
              <button
                type="button"
                className="pa-card__btn"
                onClick={() => onSelectItem(item)}
                aria-label={`${item.name} — подробнее`}
              >
                <div className="pa-card__media">
                  <img
                    src={item.image}
                    alt={`${item.name} — ${item.metal}`}
                    width={1000}
                    height={1000}
                    loading="lazy"
                    decoding="async"
                    className="pa-card__img pa-card__img--primary"
                  />
                  {item.modelImage && (
                    <img
                      src={item.modelImage}
                      alt={`${item.name} на модели`}
                      width={1000}
                      height={1000}
                      loading="lazy"
                      decoding="async"
                      className="pa-card__img pa-card__img--model"
                    />
                  )}
                </div>

                <div className="pa-card__meta">
                  <span className="pa-card__sub">{item.stone}</span>
                  <h3 className="pa-card__title">{item.name}</h3>
                  <div className="pa-card__hover-row">
                    <span className="pa-card__status">
                      {item.availability === 'in-stock' ? 'В наличии' : 'На заказ'} · Арт.{' '}
                      {item.article}
                    </span>
                    <ArrowRight size={14} strokeWidth={1.5} className="pa-card__arrow" />
                  </div>
                </div>
                <span className="pa-card__bottom-line" aria-hidden="true" />
              </button>
            </article>
          ))}

          {showBoutiqueFiller && (
            <article className="pa-card pa-card--concierge">
              <button
                type="button"
                className="pa-concierge"
                onClick={onInquireBoutique}
              >
                <span className="pa-concierge__eyebrow">Индивидуальный подбор</span>
                <h3 className="pa-concierge__title">
                  Примерка коллекции в салоне ROBERTO BRAVO
                </h3>
                <p className="pa-concierge__text">
                  Подготовим выбранные украшения и подарочную упаковку к вашему визиту в ТЦ
                  «Капитолий».
                </p>
                <span className="pa-concierge__cta">
                  <span>Записаться</span>
                  <ArrowRight size={14} strokeWidth={1.5} />
                </span>
              </button>
            </article>
          )}
        </div>
      )}

      {/* Full-width Parure Atelier "ЗАГРУЗИТЬ ЕЩЁ" bar */}
      {!hasActiveFilters && remainingCount > 0 && (
        <button
          type="button"
          className="pa-load-more"
          onClick={() => setVisibleCount(filteredItems.length)}
        >
          <span>Загрузить ещё</span>
          <span className="pa-load-more__count">+{remainingCount}</span>
        </button>
      )}
    </section>
  );
}
