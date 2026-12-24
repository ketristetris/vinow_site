import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Heart,
  RotateCcw,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  ASSAY_FILTERS,
  AssayFilterId,
  BRANDS,
  CATEGORIES,
  FILTER_COLLECTIONS,
  JEWELRY_ITEMS,
  JewelryBrand,
  JewelryCategory,
  JewelryItem,
  METAL_FILTERS,
  MetalFilterId,
  STONE_FILTERS,
  StoneFilterId,
} from '../data/products';
import './CatalogSection.css';

type DropdownKey = 'brand' | 'collection' | 'category' | 'stone' | 'metal' | 'assay' | 'sort';
type SortMode = 'popular' | 'name-asc' | 'article';
type CategoryValue = Exclude<JewelryCategory, 'all'>;
type CollectionFilterValue = 'Salsa' | 'Naviblue';

interface CatalogSectionProps {
  savedIds: Set<string>;
  onToggleSave: (id: string) => void;
  onSelectItem: (item: JewelryItem) => void;
  onInquireBoutique: () => void;
}

const INITIAL_BATCH = 12;

const CATALOG_VIDEOS = {
  salsa: './video/3D_SALSA_RU.mp4',
  mavi: './video/RB_MAVIPIRLANTA_3.mp4',
} as const;

function CatalogVideoTile({ src, variant }: { src: string; variant: 'right' | 'left' }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Autoplay may be deferred until user interaction
      });
    }
  }, []);

  return (
    <div className={`rb-video-tile rb-video-tile--${variant}`} aria-hidden="true">
      <video
        ref={videoRef}
        className="rb-video-tile__video"
        src={src}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        disablePictureInPicture
      />
    </div>
  );
}

function CategoryLineIcon({ category }: { category: CategoryValue }) {
  if (category === 'rings') {
    return (
      <svg viewBox="0 0 22 22" fill="none" className="rb-cat-icon" aria-hidden="true">
        <circle cx="11" cy="13" r="5.8" stroke="currentColor" strokeWidth="1.35" />
        <path
          d="M8.5 6.8 L11 4.2 L13.5 6.8 L11 8.4 Z"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (category === 'necklaces') {
    return (
      <svg viewBox="0 0 22 22" fill="none" className="rb-cat-icon" aria-hidden="true">
        <path
          d="M4.5 4.5 C5 11.5, 8 15, 11 15 C14 15, 17 11.5, 17.5 4.5"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <path
          d="M11 15 L13.2 17.8 L11 20.2 L8.8 17.8 Z"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (category === 'earrings') {
    return (
      <svg viewBox="0 0 22 22" fill="none" className="rb-cat-icon" aria-hidden="true">
        <circle cx="8" cy="5.5" r="2" stroke="currentColor" strokeWidth="1.35" />
        <path d="M8 7.5 V17.5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
        <circle cx="14.5" cy="5.5" r="2" stroke="currentColor" strokeWidth="1.35" />
        <path d="M14.5 7.5 V15" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
        <circle cx="14.5" cy="17" r="1.4" stroke="currentColor" strokeWidth="1.35" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 22 22" fill="none" className="rb-cat-icon" aria-hidden="true">
      <ellipse cx="11" cy="11.5" rx="7.5" ry="5.5" stroke="currentColor" strokeWidth="1.35" />
      <path d="M11 5.2 L12.4 6.6 L11 8 L9.6 6.6 Z" fill="currentColor" />
    </svg>
  );
}

function StoneSwatch({ stone }: { stone: StoneFilterId }) {
  const cls =
    stone === 'blue-diamond'
      ? 'rb-stone-swatch rb-stone-swatch--blue'
      : stone === 'diamond'
        ? 'rb-stone-swatch rb-stone-swatch--white'
        : 'rb-stone-swatch rb-stone-swatch--none';
  return <span className={cls} aria-hidden="true" />;
}

function MetalSwatch({ metal }: { metal: MetalFilterId }) {
  return <span className={`rb-metal-swatch rb-metal-swatch--${metal}`} aria-hidden="true" />;
}

interface CatalogCardProps {
  item: JewelryItem;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onSelectItem: (item: JewelryItem) => void;
}

function CatalogCard({ item, isSaved, onToggleSave, onSelectItem }: CatalogCardProps) {
  return (
    <article className={`rb-card ${item.modelImage ? 'rb-card--has-model' : ''}`}>
      <div className="rb-card__media-wrap">
        <button
          type="button"
          className="rb-card__media-trigger"
          onClick={() => onSelectItem(item)}
          aria-label={`${item.name} — открыть карточку изделия`}
        >
          <div className="rb-card__media">
            <img
              src={item.image}
              alt={`${item.name} — ${item.metal}`}
              width={1000}
              height={1000}
              loading="lazy"
              decoding="async"
              className="rb-card__img rb-card__img--primary"
            />
            {item.modelImage && (
              <img
                src={item.modelImage}
                alt={`${item.name} на модели`}
                width={1000}
                height={1000}
                loading="lazy"
                decoding="async"
                className="rb-card__img rb-card__img--model"
              />
            )}
          </div>
        </button>

        {/* Minimalist quick-save heart control */}
        <button
          type="button"
          className={`rb-card__save ${isSaved ? 'is-saved' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave(item.id);
          }}
          aria-label={isSaved ? 'Убрать из избранного' : 'Сохранить в избранное'}
          aria-pressed={isSaved}
          title={isSaved ? 'В избранном' : 'В избранное'}
        >
          <Heart size={15} strokeWidth={1.65} fill={isSaved ? 'currentColor' : 'none'} />
        </button>
      </div>

      <button
        type="button"
        className="rb-card__body"
        onClick={() => onSelectItem(item)}
        aria-label={`${item.name} — подробнее`}
      >
        <span className="rb-card__stone">{item.stone}</span>
        <h3 className="rb-card__title">{item.name}</h3>

        <div className="rb-card__footer">
          <span className="rb-card__meta">
            <span
              className={`rb-card__dot ${
                item.availability === 'in-stock' ? 'rb-card__dot--stock' : 'rb-card__dot--order'
              }`}
              aria-hidden="true"
            />
            <span className="rb-card__status">
              {item.availability === 'in-stock' ? 'В наличии' : 'На заказ'}
            </span>
            <span className="rb-card__sep">·</span>
            <span className="rb-card__article">{item.article}</span>
          </span>

          <ArrowRight size={15} strokeWidth={1.55} className="rb-card__arrow" />
        </div>
      </button>

      <span className="rb-card__accent-bar" aria-hidden="true" />
    </article>
  );
}

export function CatalogSection({
  savedIds,
  onToggleSave,
  onSelectItem,
  onInquireBoutique,
}: CatalogSectionProps) {
  const [openDropdown, setOpenDropdown] = useState<DropdownKey | null>(null);
  const [selectedBrands, setSelectedBrands] = useState<JewelryBrand[]>([]);
  const [selectedCollections, setSelectedCollections] = useState<CollectionFilterValue[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<CategoryValue[]>([]);
  const [selectedStones, setSelectedStones] = useState<StoneFilterId[]>([]);
  const [selectedMetals, setSelectedMetals] = useState<MetalFilterId[]>([]);
  const [selectedAssays, setSelectedAssays] = useState<AssayFilterId[]>([]);
  const [sortMode, setSortMode] = useState<SortMode>('popular');
  const [visibleCount, setVisibleCount] = useState(INITIAL_BATCH);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!mobileFiltersOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileFiltersOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [mobileFiltersOpen]);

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

  const activeFilterCount =
    selectedBrands.length +
    selectedCollections.length +
    selectedCategories.length +
    selectedStones.length +
    selectedMetals.length +
    selectedAssays.length;

  const hasActiveFilters = activeFilterCount > 0;

  const resetFilters = () => {
    setSelectedBrands([]);
    setSelectedCollections([]);
    setSelectedCategories([]);
    setSelectedStones([]);
    setSelectedMetals([]);
    setSelectedAssays([]);
    setSortMode('popular');
    setVisibleCount(INITIAL_BATCH);
    setOpenDropdown(null);
  };

  const filteredItems = useMemo(() => {
    const base = JEWELRY_ITEMS.filter((item) => {
      if (selectedBrands.length > 0 && !selectedBrands.includes(item.brand)) return false;
      if (
        selectedCollections.length > 0 &&
        !selectedCollections.includes(item.collection as CollectionFilterValue)
      ) {
        return false;
      }
      if (selectedCategories.length > 0 && !selectedCategories.includes(item.category)) return false;
      if (
        selectedStones.length > 0 &&
        !selectedStones.some((s) => item.stoneFilters.includes(s))
      ) {
        return false;
      }
      if (
        selectedMetals.length > 0 &&
        !selectedMetals.some((m) => item.metalFilters.includes(m))
      ) {
        return false;
      }
      if (selectedAssays.length > 0 && !selectedAssays.includes(item.assay)) return false;
      return true;
    });

    if (sortMode === 'name-asc') {
      return [...base].sort((a, b) => a.name.localeCompare(b.name, 'ru'));
    }
    if (sortMode === 'article') {
      return [...base].sort((a, b) => a.article.localeCompare(b.article));
    }
    return base;
  }, [
    selectedBrands,
    selectedCollections,
    selectedCategories,
    selectedStones,
    selectedMetals,
    selectedAssays,
    sortMode,
  ]);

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
    <section id="catalog" className="rb-catalog" aria-label="Каталог украшений">
      {/* Dark Brandbook Sticky Filter & Sort Bar */}
      <div ref={barRef} className="rb-bar">
        <div className="rb-bar__inner">
          {/* Mobile Compact Trigger Row */}
          <div className="rb-bar__mobile-row">
            <button
              type="button"
              className={`rb-bar__filter-btn ${activeFilterCount > 0 ? 'has-value' : ''}`}
              onClick={() => setMobileFiltersOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={mobileFiltersOpen}
            >
              <SlidersHorizontal size={15} strokeWidth={1.65} aria-hidden="true" />
              <span>Фильтры</span>
              {activeFilterCount > 0 && (
                <span className="rb-dd__badge">{activeFilterCount}</span>
              )}
            </button>

            <div className="rb-bar__count">
              Подобрано товаров <strong>{filteredItems.length}</strong>
            </div>
          </div>

          <div className="rb-bar__filters">
            {/* 1. БРЕНД */}
            <div className="rb-dd">
              <button
                type="button"
                className={`rb-dd__trigger ${openDropdown === 'brand' ? 'is-open' : ''} ${
                  selectedBrands.length > 0 ? 'has-value' : ''
                }`}
                onClick={() => toggleDropdown('brand')}
                aria-expanded={openDropdown === 'brand'}
              >
                <span>Бренд</span>
                {selectedBrands.length > 0 && (
                  <span className="rb-dd__badge">{selectedBrands.length}</span>
                )}
                <ChevronDown size={14} strokeWidth={1.6} className="rb-dd__chevron" />
              </button>

              {openDropdown === 'brand' && (
                <div className="rb-dd__menu" role="menu">
                  {BRANDS.map((brand) => {
                    const active = selectedBrands.includes(brand);
                    return (
                      <button
                        key={brand}
                        type="button"
                        role="menuitemcheckbox"
                        aria-checked={active}
                        className={`rb-dd__option ${active ? 'is-selected' : ''}`}
                        onClick={() => setSelectedBrands((prev) => toggleInList(prev, brand))}
                      >
                        <span className="rb-dd__check">
                          {active && <Check size={11} strokeWidth={2.4} />}
                        </span>
                        <span>{brand}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* 2. КОЛЛЕКЦИИ */}
            <div className="rb-dd">
              <button
                type="button"
                className={`rb-dd__trigger ${openDropdown === 'collection' ? 'is-open' : ''} ${
                  selectedCollections.length > 0 ? 'has-value' : ''
                }`}
                onClick={() => toggleDropdown('collection')}
                aria-expanded={openDropdown === 'collection'}
              >
                <span>Коллекции</span>
                {selectedCollections.length > 0 && (
                  <span className="rb-dd__badge">{selectedCollections.length}</span>
                )}
                <ChevronDown size={14} strokeWidth={1.6} className="rb-dd__chevron" />
              </button>

              {openDropdown === 'collection' && (
                <div className="rb-dd__menu" role="menu">
                  {FILTER_COLLECTIONS.map((col) => {
                    const active = selectedCollections.includes(col.id);
                    return (
                      <button
                        key={col.id}
                        type="button"
                        role="menuitemcheckbox"
                        aria-checked={active}
                        className={`rb-dd__option ${active ? 'is-selected' : ''}`}
                        onClick={() =>
                          setSelectedCollections((prev) => toggleInList(prev, col.id))
                        }
                      >
                        <span className="rb-dd__check">
                          {active && <Check size={11} strokeWidth={2.4} />}
                        </span>
                        <span>{col.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* 3. КАТЕГОРИЯ */}
            <div className="rb-dd">
              <button
                type="button"
                className={`rb-dd__trigger ${openDropdown === 'category' ? 'is-open' : ''} ${
                  selectedCategories.length > 0 ? 'has-value' : ''
                }`}
                onClick={() => toggleDropdown('category')}
                aria-expanded={openDropdown === 'category'}
              >
                <span>Категория</span>
                {selectedCategories.length > 0 && (
                  <span className="rb-dd__badge">{selectedCategories.length}</span>
                )}
                <ChevronDown size={14} strokeWidth={1.6} className="rb-dd__chevron" />
              </button>

              {openDropdown === 'category' && (
                <div className="rb-dd__menu rb-dd__menu--wide" role="menu">
                  {CATEGORIES.map((cat) => {
                    const active = selectedCategories.includes(cat.id);
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        role="menuitemcheckbox"
                        aria-checked={active}
                        className={`rb-dd__option ${active ? 'is-selected' : ''}`}
                        onClick={() =>
                          setSelectedCategories((prev) => toggleInList(prev, cat.id))
                        }
                      >
                        <span className="rb-dd__check">
                          {active && <Check size={11} strokeWidth={2.4} />}
                        </span>
                        <CategoryLineIcon category={cat.id} />
                        <span>{cat.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* 4. КАМЕНЬ */}
            <div className="rb-dd">
              <button
                type="button"
                className={`rb-dd__trigger ${openDropdown === 'stone' ? 'is-open' : ''} ${
                  selectedStones.length > 0 ? 'has-value' : ''
                }`}
                onClick={() => toggleDropdown('stone')}
                aria-expanded={openDropdown === 'stone'}
              >
                <span>Камень</span>
                {selectedStones.length > 0 && (
                  <span className="rb-dd__badge">{selectedStones.length}</span>
                )}
                <ChevronDown size={14} strokeWidth={1.6} className="rb-dd__chevron" />
              </button>

              {openDropdown === 'stone' && (
                <div className="rb-dd__menu rb-dd__menu--wide" role="menu">
                  {STONE_FILTERS.map((stone) => {
                    const active = selectedStones.includes(stone.id);
                    return (
                      <button
                        key={stone.id}
                        type="button"
                        role="menuitemcheckbox"
                        aria-checked={active}
                        className={`rb-dd__option ${active ? 'is-selected' : ''}`}
                        onClick={() => setSelectedStones((prev) => toggleInList(prev, stone.id))}
                      >
                        <span className="rb-dd__check">
                          {active && <Check size={11} strokeWidth={2.4} />}
                        </span>
                        <StoneSwatch stone={stone.id} />
                        <span>{stone.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* 5. МЕТАЛЛ */}
            <div className="rb-dd">
              <button
                type="button"
                className={`rb-dd__trigger ${openDropdown === 'metal' ? 'is-open' : ''} ${
                  selectedMetals.length > 0 ? 'has-value' : ''
                }`}
                onClick={() => toggleDropdown('metal')}
                aria-expanded={openDropdown === 'metal'}
              >
                <span>Металл</span>
                {selectedMetals.length > 0 && (
                  <span className="rb-dd__badge">{selectedMetals.length}</span>
                )}
                <ChevronDown size={14} strokeWidth={1.6} className="rb-dd__chevron" />
              </button>

              {openDropdown === 'metal' && (
                <div className="rb-dd__menu rb-dd__menu--wide" role="menu">
                  {METAL_FILTERS.map((metal) => {
                    const active = selectedMetals.includes(metal.id);
                    return (
                      <button
                        key={metal.id}
                        type="button"
                        role="menuitemcheckbox"
                        aria-checked={active}
                        className={`rb-dd__option ${active ? 'is-selected' : ''}`}
                        onClick={() => setSelectedMetals((prev) => toggleInList(prev, metal.id))}
                      >
                        <span className="rb-dd__check">
                          {active && <Check size={11} strokeWidth={2.4} />}
                        </span>
                        <MetalSwatch metal={metal.id} />
                        <span>{metal.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* 6. ПРОБА */}
            <div className="rb-dd">
              <button
                type="button"
                className={`rb-dd__trigger ${openDropdown === 'assay' ? 'is-open' : ''} ${
                  selectedAssays.length > 0 ? 'has-value' : ''
                }`}
                onClick={() => toggleDropdown('assay')}
                aria-expanded={openDropdown === 'assay'}
              >
                <span>Проба</span>
                {selectedAssays.length > 0 && (
                  <span className="rb-dd__badge">{selectedAssays.length}</span>
                )}
                <ChevronDown size={14} strokeWidth={1.6} className="rb-dd__chevron" />
              </button>

              {openDropdown === 'assay' && (
                <div className="rb-dd__menu" role="menu">
                  {ASSAY_FILTERS.map((assay) => {
                    const active = selectedAssays.includes(assay.id);
                    return (
                      <button
                        key={assay.id}
                        type="button"
                        role="menuitemcheckbox"
                        aria-checked={active}
                        className={`rb-dd__option ${active ? 'is-selected' : ''}`}
                        onClick={() => setSelectedAssays((prev) => toggleInList(prev, assay.id))}
                      >
                        <span className="rb-dd__check">
                          {active && <Check size={11} strokeWidth={2.4} />}
                        </span>
                        <span>{assay.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <span className="rb-bar__divider" aria-hidden="true" />

            {/* УПОРЯДОЧИТЬ */}
            <div className="rb-dd">
              <button
                type="button"
                className={`rb-dd__trigger ${openDropdown === 'sort' ? 'is-open' : ''} ${
                  sortMode !== 'popular' ? 'has-value' : ''
                }`}
                onClick={() => toggleDropdown('sort')}
                aria-expanded={openDropdown === 'sort'}
              >
                <span>Упорядочить</span>
                <ChevronDown size={14} strokeWidth={1.6} className="rb-dd__chevron" />
              </button>

              {openDropdown === 'sort' && (
                <div className="rb-dd__menu" role="menu">
                  {(['popular', 'name-asc', 'article'] as SortMode[]).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      role="menuitemradio"
                      aria-checked={sortMode === mode}
                      className={`rb-dd__option ${sortMode === mode ? 'is-selected' : ''}`}
                      onClick={() => {
                        setSortMode(mode);
                        setOpenDropdown(null);
                      }}
                    >
                      <span className="rb-dd__check">
                        {sortMode === mode && <Check size={11} strokeWidth={2.4} />}
                      </span>
                      <span>{sortLabels[mode]}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {hasActiveFilters && (
              <button type="button" className="rb-bar__reset" onClick={resetFilters}>
                <RotateCcw size={13} strokeWidth={1.6} />
                <span>Сбросить</span>
              </button>
            )}
          </div>

          <div className="rb-bar__count rb-bar__count--desktop">
            Подобрано товаров <strong>{filteredItems.length}</strong>
          </div>
        </div>
      </div>

      {/* Mobile Filter Popup */}
      {mobileFiltersOpen && (
        <div
          className="rb-filter-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Фильтры каталога"
        >
          <div
            className="rb-filter-modal__backdrop"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="rb-filter-dialog">
            <div className="rb-filter-dialog__head">
              <div className="rb-filter-dialog__head-meta">
                <h3 className="rb-filter-dialog__title">Фильтры</h3>
                <span className="rb-filter-dialog__count">
                  Подобрано товаров: <strong>{filteredItems.length}</strong>
                </span>
              </div>
              <button
                type="button"
                className="rb-filter-dialog__close"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Закрыть фильтры"
              >
                <X size={20} strokeWidth={1.55} />
              </button>
            </div>

            <div className="rb-filter-dialog__body">
              {/* 1. БРЕНД */}
              <div className="rb-filter-group">
                <span className="rb-filter-group__label">Бренд</span>
                <div className="rb-filter-group__options">
                  {BRANDS.map((brand) => {
                    const active = selectedBrands.includes(brand);
                    return (
                      <button
                        key={brand}
                        type="button"
                        aria-pressed={active}
                        className={`rb-filter-chip ${active ? 'is-selected' : ''}`}
                        onClick={() => setSelectedBrands((prev) => toggleInList(prev, brand))}
                      >
                        <span>{brand}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. КОЛЛЕКЦИИ */}
              <div className="rb-filter-group">
                <span className="rb-filter-group__label">Коллекции</span>
                <div className="rb-filter-group__options">
                  {FILTER_COLLECTIONS.map((col) => {
                    const active = selectedCollections.includes(col.id);
                    return (
                      <button
                        key={col.id}
                        type="button"
                        aria-pressed={active}
                        className={`rb-filter-chip ${active ? 'is-selected' : ''}`}
                        onClick={() =>
                          setSelectedCollections((prev) => toggleInList(prev, col.id))
                        }
                      >
                        <span>{col.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. КАТЕГОРИЯ */}
              <div className="rb-filter-group">
                <span className="rb-filter-group__label">Категория</span>
                <div className="rb-filter-group__options">
                  {CATEGORIES.map((cat) => {
                    const active = selectedCategories.includes(cat.id);
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        aria-pressed={active}
                        className={`rb-filter-chip ${active ? 'is-selected' : ''}`}
                        onClick={() =>
                          setSelectedCategories((prev) => toggleInList(prev, cat.id))
                        }
                      >
                        <CategoryLineIcon category={cat.id} />
                        <span>{cat.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 4. КАМЕНЬ */}
              <div className="rb-filter-group">
                <span className="rb-filter-group__label">Камень</span>
                <div className="rb-filter-group__options">
                  {STONE_FILTERS.map((stone) => {
                    const active = selectedStones.includes(stone.id);
                    return (
                      <button
                        key={stone.id}
                        type="button"
                        aria-pressed={active}
                        className={`rb-filter-chip ${active ? 'is-selected' : ''}`}
                        onClick={() => setSelectedStones((prev) => toggleInList(prev, stone.id))}
                      >
                        <StoneSwatch stone={stone.id} />
                        <span>{stone.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 5. МЕТАЛЛ */}
              <div className="rb-filter-group">
                <span className="rb-filter-group__label">Металл</span>
                <div className="rb-filter-group__options">
                  {METAL_FILTERS.map((metal) => {
                    const active = selectedMetals.includes(metal.id);
                    return (
                      <button
                        key={metal.id}
                        type="button"
                        aria-pressed={active}
                        className={`rb-filter-chip ${active ? 'is-selected' : ''}`}
                        onClick={() => setSelectedMetals((prev) => toggleInList(prev, metal.id))}
                      >
                        <MetalSwatch metal={metal.id} />
                        <span>{metal.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 6. ПРОБА */}
              <div className="rb-filter-group">
                <span className="rb-filter-group__label">Проба</span>
                <div className="rb-filter-group__options">
                  {ASSAY_FILTERS.map((assay) => {
                    const active = selectedAssays.includes(assay.id);
                    return (
                      <button
                        key={assay.id}
                        type="button"
                        aria-pressed={active}
                        className={`rb-filter-chip ${active ? 'is-selected' : ''}`}
                        onClick={() => setSelectedAssays((prev) => toggleInList(prev, assay.id))}
                      >
                        <span>{assay.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* УПОРЯДОЧИТЬ */}
              <div className="rb-filter-group">
                <span className="rb-filter-group__label">Упорядочить</span>
                <div className="rb-filter-group__options">
                  {(['popular', 'name-asc', 'article'] as SortMode[]).map((mode) => {
                    const active = sortMode === mode;
                    return (
                      <button
                        key={mode}
                        type="button"
                        aria-pressed={active}
                        className={`rb-filter-chip ${active ? 'is-selected' : ''}`}
                        onClick={() => setSortMode(mode)}
                      >
                        <span>{sortLabels[mode]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="rb-filter-dialog__foot">
              {(hasActiveFilters || sortMode !== 'popular') && (
                <button
                  type="button"
                  className="rb-filter-dialog__reset"
                  onClick={resetFilters}
                >
                  <RotateCcw size={14} strokeWidth={1.6} />
                  <span>Сбросить</span>
                </button>
              )}
              <button
                type="button"
                className="btn btn--primary rb-filter-dialog__apply"
                onClick={() => setMobileFiltersOpen(false)}
              >
                Применить
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Light Gallery 4-Column Square Grid */}
      <div className="rb-catalog__stage">
        {shownItems.length === 0 ? (
          <div className="rb-empty">
            <p className="rb-empty__title">По выбранным параметрам изделий не найдено</p>
            <button type="button" className="btn btn--outline" onClick={resetFilters}>
              Сбросить фильтры
            </button>
          </div>
        ) : (
          <div className="rb-grid">
            {shownItems.slice(0, 2).map((item) => (
              <CatalogCard
                key={item.id}
                item={item}
                isSaved={savedIds.has(item.id)}
                onToggleSave={onToggleSave}
                onSelectItem={onSelectItem}
              />
            ))}

            {!hasActiveFilters && shownItems.length >= 4 && (
              <CatalogVideoTile src={CATALOG_VIDEOS.salsa} variant="right" />
            )}

            {shownItems.slice(2, 6).map((item) => (
              <CatalogCard
                key={item.id}
                item={item}
                isSaved={savedIds.has(item.id)}
                onToggleSave={onToggleSave}
                onSelectItem={onSelectItem}
              />
            ))}

            {!hasActiveFilters && shownItems.length >= 8 && (
              <CatalogVideoTile src={CATALOG_VIDEOS.mavi} variant="left" />
            )}

            {shownItems.slice(6).map((item) => (
              <CatalogCard
                key={item.id}
                item={item}
                isSaved={savedIds.has(item.id)}
                onToggleSave={onToggleSave}
                onSelectItem={onSelectItem}
              />
            ))}

            {showBoutiqueFiller && (
              <article className="rb-card rb-card--concierge">
                <button
                  type="button"
                  className="rb-concierge"
                  onClick={onInquireBoutique}
                >
                  <h3 className="rb-concierge__title">
                    Примерка коллекции в салоне ROBERTO BRAVO
                  </h3>
                  <p className="rb-concierge__text">
                    Подготовим выбранные украшения и фирменную подарочную упаковку к вашему
                    визиту в ТЦ «Капитолий».
                  </p>
                  <span className="rb-concierge__cta">
                    <span>Записаться</span>
                    <ArrowRight size={15} strokeWidth={1.55} />
                  </span>
                </button>
              </article>
            )}
          </div>
        )}
      </div>

      {/* Calm Dark Editorial "Показать ещё" Button */}
      {!hasActiveFilters && remainingCount > 0 && (
        <div className="rb-load-more-wrap">
          <button
            type="button"
            className="rb-load-more"
            onClick={() => setVisibleCount(filteredItems.length)}
          >
            <span>Показать ещё</span>
          </button>
        </div>
      )}
    </section>
  );
}
