import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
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
  JewelryBrand,
  JewelryItem,
  METAL_FILTERS,
  MetalFilterId,
  STONE_FILTERS,
  StoneFilterId,
} from '../data/products';
import type {
  SanityCatalogFiltersConfig,
  SanityCatalogVideoTile,
  SanityFilterOption,
} from '../lib/sanity';
import { useLanguage } from '../i18n/LanguageContext';
import './CatalogSection.css';

type DropdownKey = 'brand' | 'collection' | 'category' | 'stone' | 'metal' | 'assay' | 'sort';
type SortMode = 'popular' | 'name-asc' | 'article';

interface ResolvedFilterOption {
  id: string;
  label: string;
  swatchColor?: string;
}

interface CatalogSectionProps {
  items: JewelryItem[];
  loading?: boolean;
  loadError?: boolean;
  onRetry?: () => void;
  filterConfig?: SanityCatalogFiltersConfig | null;
  brandFilterRequest?: { brand: JewelryBrand; token: number } | null;
  catalogVideos?: {
    first?: string;
    second?: string;
    tiles?: SanityCatalogVideoTile[];
  };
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

function inferGemColor(stone: string): string | undefined {
  const s = stone.toLowerCase();
  if (s.includes('изумруд') || s.includes('emerald')) return '#1E7B53';
  if (s.includes('рубин') || s.includes('ruby') || s.includes('гранат') || s.includes('garnet')) {
    return '#9E1B32';
  }
  if (s.includes('сапфир') || s.includes('sapphire')) return '#1D4E89';
  if (s.includes('аметист') || s.includes('amethyst')) return '#6E458E';
  if (s.includes('топаз') || s.includes('topaz') || s.includes('аквамарин') || s.includes('aquamarine')) {
    return '#65B2D4';
  }
  if (s.includes('бирюз') || s.includes('turquoise') || s.includes('тиффани')) return '#5CC2BD';
  if (s.includes('жемчуг') || s.includes('pearl') || s.includes('опал') || s.includes('opal')) {
    return '#F3EFEA';
  }
  if (s.includes('цитрин') || s.includes('citrine') || s.includes('янтар') || s.includes('amber')) {
    return '#D69A32';
  }
  if (s.includes('турмалин') || s.includes('tourmaline') || s.includes('розов') || s.includes('pink')) {
    return '#D66C8B';
  }
  if (s.includes('оникс') || s.includes('onyx') || s.includes('чёрн') || s.includes('черн') || s.includes('black')) {
    return '#232020';
  }
  return undefined;
}

function mergeFilterOptions(
  sanityList: SanityFilterOption[] | undefined,
  defaults: { id: string; label: string }[],
  discoveredIds: string[],
  lang: 'ru' | 'en',
  fallbackLabels?: Record<string, string>,
): ResolvedFilterOption[] {
  const result: ResolvedFilterOption[] = [];
  const seen = new Set<string>();

  const hasSanityList = Array.isArray(sanityList) && sanityList.length > 0;
  if (hasSanityList) {
    for (const opt of sanityList) {
      const id = opt.value?.trim();
      if (!id || seen.has(id)) continue;
      seen.add(id);
      const label =
        lang === 'en'
          ? opt.labelEn?.trim() || opt.labelRu?.trim() || id
          : opt.labelRu?.trim() || id;
      result.push({ id, label, swatchColor: opt.swatchColor?.trim() || undefined });
    }
    return result;
  }

  for (const def of defaults) {
    if (seen.has(def.id)) continue;
    seen.add(def.id);
    result.push({ id: def.id, label: fallbackLabels?.[def.id] || def.label });
  }

  for (const rawId of discoveredIds) {
    const id = rawId.trim();
    if (!id || seen.has(id)) continue;
    seen.add(id);
    result.push({ id, label: fallbackLabels?.[id] || id });
  }

  return result;
}

function CatalogVideoTile({
  src,
  variant,
}: {
  src: string;
  variant: 'right' | 'left' | 'full';
}) {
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
  }, [src]);

  return (
    <div className={`rb-video-tile rb-video-tile--${variant}`} aria-hidden="true">
      <video
        key={src}
        ref={videoRef}
        className="rb-video-tile__video"
        src={src}
        autoPlay
        loop
        muted
        playsInline
        controls={false}
        controlsList="nodownload nofullscreen noremoteplayback noplaybackrate"
        preload="metadata"
        disablePictureInPicture
        disableRemotePlayback
        tabIndex={-1}
        aria-hidden="true"
        onContextMenu={(e) => e.preventDefault()}
      />
    </div>
  );
}

function CategoryLineIcon({ category }: { category: string }) {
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
  if (category === 'bracelets') {
    return (
      <svg viewBox="0 0 22 22" fill="none" className="rb-cat-icon" aria-hidden="true">
        <ellipse cx="11" cy="11.5" rx="7.5" ry="5.5" stroke="currentColor" strokeWidth="1.35" />
        <path d="M11 5.2 L12.4 6.6 L11 8 L9.6 6.6 Z" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 22 22" fill="none" className="rb-cat-icon" aria-hidden="true">
      <path
        d="M11 4 L15.5 11 L11 18 L6.5 11 Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function StoneSwatch({ stone, color }: { stone: StoneFilterId; color?: string }) {
  if (color) {
    return (
      <span
        className="rb-stone-swatch"
        style={{ background: color, borderColor: 'rgba(255, 255, 255, 0.35)' }}
        aria-hidden="true"
      />
    );
  }
  if (stone === 'blue-diamond') {
    return <span className="rb-stone-swatch rb-stone-swatch--blue" aria-hidden="true" />;
  }
  if (stone === 'diamond') {
    return <span className="rb-stone-swatch rb-stone-swatch--white" aria-hidden="true" />;
  }
  if (stone === 'none' || stone.toLowerCase().includes('без вставок')) {
    return <span className="rb-stone-swatch rb-stone-swatch--none" aria-hidden="true" />;
  }
  const inferred = inferGemColor(stone);
  return (
    <span
      className="rb-stone-swatch"
      style={{
        background: inferred || 'radial-gradient(circle at 35% 35%, #f5efe6, #c6b7a4)',
        borderColor: 'rgba(255, 255, 255, 0.32)',
      }}
      aria-hidden="true"
    />
  );
}

function MetalSwatch({ metal, color }: { metal: MetalFilterId; color?: string }) {
  if (color) {
    return <span className="rb-metal-swatch" style={{ background: color }} aria-hidden="true" />;
  }
  const known = metal === 'white-gold' || metal === 'rose-gold' || metal === 'yellow-gold' || metal === 'silver';
  if (known) {
    return <span className={`rb-metal-swatch rb-metal-swatch--${metal}`} aria-hidden="true" />;
  }
  return (
    <span
      className="rb-metal-swatch"
      style={{ background: 'linear-gradient(135deg, #f1ebe3, #b9ab99)' }}
      aria-hidden="true"
    />
  );
}

interface CatalogCardProps {
  item: JewelryItem;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onSelectItem: (item: JewelryItem) => void;
}

function CatalogCard({ item, isSaved, onToggleSave, onSelectItem }: CatalogCardProps) {
  const { lang, t } = useLanguage();
  const displayName = lang === 'ru' ? item.name : item.nameEn;
  const displayMetal = lang === 'ru' ? item.metal : item.metalEn;
  const displayStone =
    lang === 'ru' ? item.stone : item.stoneEn || t.catalog.stones[item.stone] || item.stone;

  return (
    <article className={`rb-card ${item.modelImage ? 'rb-card--has-model' : ''}`}>
      <div className="rb-card__media-wrap">
        <button
          type="button"
          className="rb-card__media-trigger"
          onClick={() => onSelectItem(item)}
          aria-label={t.catalog.openCardAria(displayName)}
        >
          <div className="rb-card__media">
            <img
              src={item.image}
              alt={`${displayName} — ${displayMetal}`}
              width={1000}
              height={1000}
              loading="lazy"
              decoding="async"
              className="rb-card__img rb-card__img--primary"
            />
            {item.modelImage && (
              <img
                src={item.modelImage}
                alt={t.catalog.itemOnModelAlt(displayName)}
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
          aria-label={isSaved ? t.catalog.saveRemoveAria : t.catalog.saveAddAria}
          aria-pressed={isSaved}
          title={isSaved ? t.catalog.saveAddedTitle : t.catalog.saveAddTitle}
        >
          <Heart size={15} strokeWidth={1.65} fill={isSaved ? 'currentColor' : 'none'} />
        </button>
      </div>

      <button
        type="button"
        className="rb-card__body"
        onClick={() => onSelectItem(item)}
        aria-label={t.catalog.itemDetailsAria(displayName)}
      >
        <span className="rb-card__stone">{displayStone}</span>
        <h3 className="rb-card__title">{displayName}</h3>

        <div className="rb-card__footer">
          <span className="rb-card__meta">
            <span
              className={`rb-card__dot ${
                item.availability === 'in-stock' ? 'rb-card__dot--stock' : 'rb-card__dot--order'
              }`}
              aria-hidden="true"
            />
            <span className="rb-card__status">
              {item.availability === 'in-stock' ? t.catalog.inStock : t.catalog.preorder}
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
  items,
  loading = false,
  loadError = false,
  onRetry,
  filterConfig,
  brandFilterRequest,
  catalogVideos,
  savedIds,
  onToggleSave,
  onSelectItem,
  onInquireBoutique,
}: CatalogSectionProps) {
  const { lang, t } = useLanguage();
  const [openDropdown, setOpenDropdown] = useState<DropdownKey | null>(null);
  const [selectedBrands, setSelectedBrands] = useState<JewelryBrand[]>([]);
  const [selectedCollections, setSelectedCollections] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedStones, setSelectedStones] = useState<StoneFilterId[]>([]);
  const [selectedMetals, setSelectedMetals] = useState<MetalFilterId[]>([]);
  const [selectedAssays, setSelectedAssays] = useState<AssayFilterId[]>([]);
  const [sortMode, setSortMode] = useState<SortMode>('popular');
  const [visibleCount, setVisibleCount] = useState(INITIAL_BATCH);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!brandFilterRequest) return;
    setSelectedBrands([brandFilterRequest.brand]);
    setSelectedCollections([]);
    setSelectedCategories([]);
    setSelectedStones([]);
    setSelectedMetals([]);
    setSelectedAssays([]);
    setOpenDropdown(null);
    setMobileFiltersOpen(false);
  }, [brandFilterRequest]);

  const showBrand = filterConfig?.showBrand !== false;
  const showCollection = filterConfig?.showCollection !== false;
  const showCategory = filterConfig?.showCategory !== false;
  const showStone = filterConfig?.showStone !== false;
  const showMetal = filterConfig?.showMetal !== false;
  const showAssay = filterConfig?.showAssay !== false;

  const brandOptions = useMemo(
    () =>
      mergeFilterOptions(
        filterConfig?.brands,
        BRANDS.map((b) => ({ id: b, label: b })),
        items.map((i) => i.brand),
        lang,
      ),
    [filterConfig?.brands, items, lang],
  );

  const collectionOptions = useMemo(
    () =>
      mergeFilterOptions(
        filterConfig?.collections,
        FILTER_COLLECTIONS,
        items.map((i) => i.collection),
        lang,
      ),
    [filterConfig?.collections, items, lang],
  );

  const categoryOptions = useMemo(
    () =>
      mergeFilterOptions(
        filterConfig?.categories,
        CATEGORIES,
        items.map((i) => i.category),
        lang,
        t.catalog.categories,
      ),
    [filterConfig?.categories, items, lang, t.catalog.categories],
  );

  const stoneOptions = useMemo(
    () =>
      mergeFilterOptions(
        filterConfig?.stones,
        STONE_FILTERS,
        items.flatMap((i) => i.stoneFilters),
        lang,
        t.catalog.stoneFilters,
      ),
    [filterConfig?.stones, items, lang, t.catalog.stoneFilters],
  );

  const metalOptions = useMemo(
    () =>
      mergeFilterOptions(
        filterConfig?.metals,
        METAL_FILTERS,
        items.flatMap((i) => i.metalFilters),
        lang,
        t.catalog.metalFilters,
      ),
    [filterConfig?.metals, items, lang, t.catalog.metalFilters],
  );

  const assayOptions = useMemo(
    () =>
      mergeFilterOptions(
        filterConfig?.assays,
        ASSAY_FILTERS,
        items.map((i) => i.assay),
        lang,
        t.catalog.assayFilters,
      ),
    [filterConfig?.assays, items, lang, t.catalog.assayFilters],
  );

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
    const base = items.filter((item) => {
      if (selectedBrands.length > 0 && !selectedBrands.includes(item.brand)) return false;
      if (selectedCollections.length > 0 && !selectedCollections.includes(item.collection)) {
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
      return [...base].sort((a, b) =>
        lang === 'ru'
          ? a.name.localeCompare(b.name, 'ru')
          : a.nameEn.localeCompare(b.nameEn, 'en'),
      );
    }
    if (sortMode === 'article') {
      return [...base].sort((a, b) => a.article.localeCompare(b.article));
    }
    return base;
  }, [
    items,
    selectedBrands,
    selectedCollections,
    selectedCategories,
    selectedStones,
    selectedMetals,
    selectedAssays,
    sortMode,
    lang,
  ]);

  const shownItems = hasActiveFilters ? filteredItems : filteredItems.slice(0, visibleCount);
  const remainingCount = Math.max(0, filteredItems.length - shownItems.length);

  const showBoutiqueFiller =
    !hasActiveFilters && remainingCount === 0 && shownItems.length % 4 === 3;

  const resolvedVideoTiles = useMemo(() => {
    if (catalogVideos?.tiles && catalogVideos.tiles.length > 0) {
      return catalogVideos.tiles.map((tile, idx) => ({
        key: `${tile.src}-${idx}`,
        src: tile.src,
        variant: (tile.side || (idx % 2 === 0 ? 'right' : 'left')) as 'right' | 'left' | 'full',
        afterCard:
          typeof tile.afterCard === 'number' && tile.afterCard >= 0
            ? Math.floor(tile.afterCard)
            : 2 + idx * 4,
      }));
    }
    return [
      {
        key: 'default-first',
        src: catalogVideos?.first || CATALOG_VIDEOS.salsa,
        variant: 'right' as const,
        afterCard: 2,
      },
      {
        key: 'default-second',
        src: catalogVideos?.second || CATALOG_VIDEOS.mavi,
        variant: 'left' as const,
        afterCard: 6,
      },
    ];
  }, [catalogVideos?.tiles, catalogVideos?.first, catalogVideos?.second]);

  const videoTilesByAfterIndex = useMemo(() => {
    const map = new Map<number, typeof resolvedVideoTiles>();
    if (hasActiveFilters) return map;
    for (const tile of resolvedVideoTiles) {
      const targetPos = Math.min(tile.afterCard, shownItems.length);
      if (shownItems.length < tile.afterCard) continue;
      const list = map.get(targetPos) || [];
      list.push(tile);
      map.set(targetPos, list);
    }
    return map;
  }, [hasActiveFilters, resolvedVideoTiles, shownItems.length]);

  const toggleDropdown = (key: DropdownKey) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  return (
    <section id="catalog" className="rb-catalog" aria-label={t.catalog.aria}>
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
              <span>{t.catalog.filtersBtn}</span>
              {activeFilterCount > 0 && (
                <span className="rb-dd__badge">{activeFilterCount}</span>
              )}
            </button>

            <div className="rb-bar__count">
              {t.catalog.foundLabel} <strong>{filteredItems.length}</strong>
            </div>
          </div>

          <div className="rb-bar__filters">
            {/* 1. BRAND */}
            {showBrand && brandOptions.length > 0 && (
              <div className="rb-dd">
                <button
                  type="button"
                  className={`rb-dd__trigger ${openDropdown === 'brand' ? 'is-open' : ''} ${
                    selectedBrands.length > 0 ? 'has-value' : ''
                  }`}
                  onClick={() => toggleDropdown('brand')}
                  aria-expanded={openDropdown === 'brand'}
                >
                  <span>{t.catalog.brand}</span>
                  {selectedBrands.length > 0 && (
                    <span className="rb-dd__badge">{selectedBrands.length}</span>
                  )}
                  <ChevronDown size={14} strokeWidth={1.6} className="rb-dd__chevron" />
                </button>

                {openDropdown === 'brand' && (
                  <div className="rb-dd__menu" role="menu">
                    {brandOptions.map((brand) => {
                      const active = selectedBrands.includes(brand.id);
                      return (
                        <button
                          key={brand.id}
                          type="button"
                          role="menuitemcheckbox"
                          aria-checked={active}
                          className={`rb-dd__option ${active ? 'is-selected' : ''}`}
                          onClick={() => setSelectedBrands((prev) => toggleInList(prev, brand.id))}
                        >
                          <span className="rb-dd__check">
                            {active && <Check size={11} strokeWidth={2.4} />}
                          </span>
                          <span>{brand.label}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* 2. COLLECTIONS */}
            {showCollection && collectionOptions.length > 0 && (
              <div className="rb-dd">
                <button
                  type="button"
                  className={`rb-dd__trigger ${openDropdown === 'collection' ? 'is-open' : ''} ${
                    selectedCollections.length > 0 ? 'has-value' : ''
                  }`}
                  onClick={() => toggleDropdown('collection')}
                  aria-expanded={openDropdown === 'collection'}
                >
                  <span>{t.catalog.collections}</span>
                  {selectedCollections.length > 0 && (
                    <span className="rb-dd__badge">{selectedCollections.length}</span>
                  )}
                  <ChevronDown size={14} strokeWidth={1.6} className="rb-dd__chevron" />
                </button>

                {openDropdown === 'collection' && (
                  <div className="rb-dd__menu" role="menu">
                    {collectionOptions.map((col) => {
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
            )}

            {/* 3. CATEGORY */}
            {showCategory && categoryOptions.length > 0 && (
              <div className="rb-dd">
                <button
                  type="button"
                  className={`rb-dd__trigger ${openDropdown === 'category' ? 'is-open' : ''} ${
                    selectedCategories.length > 0 ? 'has-value' : ''
                  }`}
                  onClick={() => toggleDropdown('category')}
                  aria-expanded={openDropdown === 'category'}
                >
                  <span>{t.catalog.category}</span>
                  {selectedCategories.length > 0 && (
                    <span className="rb-dd__badge">{selectedCategories.length}</span>
                  )}
                  <ChevronDown size={14} strokeWidth={1.6} className="rb-dd__chevron" />
                </button>

                {openDropdown === 'category' && (
                  <div className="rb-dd__menu rb-dd__menu--wide" role="menu">
                    {categoryOptions.map((cat) => {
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
            )}

            {/* 4. GEMSTONE */}
            {showStone && stoneOptions.length > 0 && (
              <div className="rb-dd">
                <button
                  type="button"
                  className={`rb-dd__trigger ${openDropdown === 'stone' ? 'is-open' : ''} ${
                    selectedStones.length > 0 ? 'has-value' : ''
                  }`}
                  onClick={() => toggleDropdown('stone')}
                  aria-expanded={openDropdown === 'stone'}
                >
                  <span>{t.catalog.stone}</span>
                  {selectedStones.length > 0 && (
                    <span className="rb-dd__badge">{selectedStones.length}</span>
                  )}
                  <ChevronDown size={14} strokeWidth={1.6} className="rb-dd__chevron" />
                </button>

                {openDropdown === 'stone' && (
                  <div className="rb-dd__menu rb-dd__menu--wide" role="menu">
                    {stoneOptions.map((stone) => {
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
                          <StoneSwatch stone={stone.id} color={stone.swatchColor} />
                          <span>{stone.label}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* 5. METAL */}
            {showMetal && metalOptions.length > 0 && (
              <div className="rb-dd">
                <button
                  type="button"
                  className={`rb-dd__trigger ${openDropdown === 'metal' ? 'is-open' : ''} ${
                    selectedMetals.length > 0 ? 'has-value' : ''
                  }`}
                  onClick={() => toggleDropdown('metal')}
                  aria-expanded={openDropdown === 'metal'}
                >
                  <span>{t.catalog.metal}</span>
                  {selectedMetals.length > 0 && (
                    <span className="rb-dd__badge">{selectedMetals.length}</span>
                  )}
                  <ChevronDown size={14} strokeWidth={1.6} className="rb-dd__chevron" />
                </button>

                {openDropdown === 'metal' && (
                  <div className="rb-dd__menu rb-dd__menu--wide" role="menu">
                    {metalOptions.map((metal) => {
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
                          <MetalSwatch metal={metal.id} color={metal.swatchColor} />
                          <span>{metal.label}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* 6. ASSAY / HALLMARK */}
            {showAssay && assayOptions.length > 0 && (
              <div className="rb-dd">
                <button
                  type="button"
                  className={`rb-dd__trigger ${openDropdown === 'assay' ? 'is-open' : ''} ${
                    selectedAssays.length > 0 ? 'has-value' : ''
                  }`}
                  onClick={() => toggleDropdown('assay')}
                  aria-expanded={openDropdown === 'assay'}
                >
                  <span>{t.catalog.assay}</span>
                  {selectedAssays.length > 0 && (
                    <span className="rb-dd__badge">{selectedAssays.length}</span>
                  )}
                  <ChevronDown size={14} strokeWidth={1.6} className="rb-dd__chevron" />
                </button>

                {openDropdown === 'assay' && (
                  <div className="rb-dd__menu" role="menu">
                    {assayOptions.map((assay) => {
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
            )}

            <span className="rb-bar__divider" aria-hidden="true" />

            {/* SORT */}
            <div className="rb-dd">
              <button
                type="button"
                className={`rb-dd__trigger ${openDropdown === 'sort' ? 'is-open' : ''} ${
                  sortMode !== 'popular' ? 'has-value' : ''
                }`}
                onClick={() => toggleDropdown('sort')}
                aria-expanded={openDropdown === 'sort'}
              >
                <span>{t.catalog.sort}</span>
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
                      <span>{t.catalog.sortLabels[mode]}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {hasActiveFilters && (
              <button type="button" className="rb-bar__reset" onClick={resetFilters}>
                <RotateCcw size={13} strokeWidth={1.6} />
                <span>{t.catalog.reset}</span>
              </button>
            )}
          </div>

          <div className="rb-bar__count rb-bar__count--desktop">
            {t.catalog.foundLabel} <strong>{filteredItems.length}</strong>
          </div>
        </div>
      </div>

      {/* Mobile Filter Popup */}
      {mobileFiltersOpen && (
        <div
          className="rb-filter-modal"
          role="dialog"
          aria-modal="true"
          aria-label={t.catalog.filtersDialogAria}
        >
          <div
            className="rb-filter-modal__backdrop"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="rb-filter-dialog">
            <div className="rb-filter-dialog__head">
              <div className="rb-filter-dialog__head-meta">
                <h3 className="rb-filter-dialog__title">{t.catalog.filtersTitle}</h3>
                <span className="rb-filter-dialog__count">
                  {t.catalog.foundLabel}: <strong>{filteredItems.length}</strong>
                </span>
              </div>
              <button
                type="button"
                className="rb-filter-dialog__close"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label={t.catalog.closeFiltersAria}
              >
                <X size={20} strokeWidth={1.55} />
              </button>
            </div>

            <div className="rb-filter-dialog__body">
              {/* 1. BRAND */}
              {showBrand && brandOptions.length > 0 && (
                <div className="rb-filter-group">
                  <span className="rb-filter-group__label">{t.catalog.brand}</span>
                  <div className="rb-filter-group__options">
                    {brandOptions.map((brand) => {
                      const active = selectedBrands.includes(brand.id);
                      return (
                        <button
                          key={brand.id}
                          type="button"
                          aria-pressed={active}
                          className={`rb-filter-chip ${active ? 'is-selected' : ''}`}
                          onClick={() => setSelectedBrands((prev) => toggleInList(prev, brand.id))}
                        >
                          <span>{brand.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 2. COLLECTIONS */}
              {showCollection && collectionOptions.length > 0 && (
                <div className="rb-filter-group">
                  <span className="rb-filter-group__label">{t.catalog.collections}</span>
                  <div className="rb-filter-group__options">
                    {collectionOptions.map((col) => {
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
              )}

              {/* 3. CATEGORY */}
              {showCategory && categoryOptions.length > 0 && (
                <div className="rb-filter-group">
                  <span className="rb-filter-group__label">{t.catalog.category}</span>
                  <div className="rb-filter-group__options">
                    {categoryOptions.map((cat) => {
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
              )}

              {/* 4. GEMSTONE */}
              {showStone && stoneOptions.length > 0 && (
                <div className="rb-filter-group">
                  <span className="rb-filter-group__label">{t.catalog.stone}</span>
                  <div className="rb-filter-group__options">
                    {stoneOptions.map((stone) => {
                      const active = selectedStones.includes(stone.id);
                      return (
                        <button
                          key={stone.id}
                          type="button"
                          aria-pressed={active}
                          className={`rb-filter-chip ${active ? 'is-selected' : ''}`}
                          onClick={() => setSelectedStones((prev) => toggleInList(prev, stone.id))}
                        >
                          <StoneSwatch stone={stone.id} color={stone.swatchColor} />
                          <span>{stone.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 5. METAL */}
              {showMetal && metalOptions.length > 0 && (
                <div className="rb-filter-group">
                  <span className="rb-filter-group__label">{t.catalog.metal}</span>
                  <div className="rb-filter-group__options">
                    {metalOptions.map((metal) => {
                      const active = selectedMetals.includes(metal.id);
                      return (
                        <button
                          key={metal.id}
                          type="button"
                          aria-pressed={active}
                          className={`rb-filter-chip ${active ? 'is-selected' : ''}`}
                          onClick={() => setSelectedMetals((prev) => toggleInList(prev, metal.id))}
                        >
                          <MetalSwatch metal={metal.id} color={metal.swatchColor} />
                          <span>{metal.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 6. ASSAY */}
              {showAssay && assayOptions.length > 0 && (
                <div className="rb-filter-group">
                  <span className="rb-filter-group__label">{t.catalog.assay}</span>
                  <div className="rb-filter-group__options">
                    {assayOptions.map((assay) => {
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
              )}

              {/* SORT */}
              <div className="rb-filter-group">
                <span className="rb-filter-group__label">{t.catalog.sort}</span>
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
                        <span>{t.catalog.sortLabels[mode]}</span>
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
                  <span>{t.catalog.reset}</span>
                </button>
              )}
              <button
                type="button"
                className="btn btn--primary rb-filter-dialog__apply"
                onClick={() => setMobileFiltersOpen(false)}
              >
                {t.catalog.applyBtn}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Light Gallery 4-Column Square Grid */}
      <div className="rb-catalog__stage">
        {loading && items.length === 0 ? (
          <div className="rb-grid" aria-busy="true">
            {Array.from({ length: 8 }).map((_, idx) => (
              <div key={idx} className="rb-card rb-card--skeleton" aria-hidden="true">
                <div className="rb-card__media-wrap rb-skeleton-shimmer" />
                <div className="rb-card__body">
                  <span className="rb-skeleton-line rb-skeleton-line--sm rb-skeleton-shimmer" />
                  <span className="rb-skeleton-line rb-skeleton-line--lg rb-skeleton-shimmer" />
                </div>
              </div>
            ))}
          </div>
        ) : loadError && items.length === 0 ? (
          <div className="rb-empty">
            <p className="rb-empty__title">
              {lang === 'ru'
                ? 'Не удалось загрузить каталог из Sanity'
                : 'Unable to load catalog from Sanity'}
            </p>
            {onRetry && (
              <button type="button" className="btn btn--outline" onClick={onRetry}>
                {lang === 'ru' ? 'Повторить попытку' : 'Retry'}
              </button>
            )}
          </div>
        ) : shownItems.length === 0 ? (
          <div className="rb-empty">
            <p className="rb-empty__title">
              {items.length === 0
                ? lang === 'ru'
                  ? 'В каталоге пока нет опубликованных украшений'
                  : 'No published jewelry pieces yet'
                : t.catalog.emptyTitle}
            </p>
            {items.length > 0 && (
              <button type="button" className="btn btn--outline" onClick={resetFilters}>
                {t.catalog.resetFilters}
              </button>
            )}
          </div>
        ) : (
          <div className="rb-grid">
            {(videoTilesByAfterIndex.get(0) || []).map((tile) => (
              <CatalogVideoTile key={tile.key} src={tile.src} variant={tile.variant} />
            ))}

            {shownItems.map((item, idx) => {
              const tilesAfter = videoTilesByAfterIndex.get(idx + 1);
              return (
                <Fragment key={item.id}>
                  <CatalogCard
                    item={item}
                    isSaved={savedIds.has(item.id)}
                    onToggleSave={onToggleSave}
                    onSelectItem={onSelectItem}
                  />
                  {tilesAfter?.map((tile) => (
                    <CatalogVideoTile key={tile.key} src={tile.src} variant={tile.variant} />
                  ))}
                </Fragment>
              );
            })}

            {showBoutiqueFiller && (
              <article className="rb-card rb-card--concierge">
                <button
                  type="button"
                  className="rb-concierge"
                  onClick={onInquireBoutique}
                >
                  <h3 className="rb-concierge__title">{t.catalog.conciergeTitle}</h3>
                  <p className="rb-concierge__text">{t.catalog.conciergeText}</p>
                  <span className="rb-concierge__cta">
                    <span>{t.catalog.conciergeCta}</span>
                    <ArrowRight size={15} strokeWidth={1.55} />
                  </span>
                </button>
              </article>
            )}
          </div>
        )}
      </div>

      {/* Calm Dark Editorial "Show more" Button */}
      {!hasActiveFilters && remainingCount > 0 && (
        <div className="rb-load-more-wrap">
          <button
            type="button"
            className="rb-load-more"
            onClick={() => setVisibleCount(filteredItems.length)}
          >
            <span>{t.catalog.loadMore}</span>
          </button>
        </div>
      )}
    </section>
  );
}
