import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Gem,
  Heart,
  Play,
} from 'lucide-react';
import { JewelryItem } from '../data/products';
import type { SanityCatalogFiltersConfig } from '../lib/sanity';
import { useLanguage } from '../i18n/LanguageContext';
import './ProductPage.css';

interface ProductPageProps {
  item: JewelryItem;
  allItems: JewelryItem[];
  catalogFilters?: SanityCatalogFiltersConfig | null;
  savedIds: Set<string>;
  onToggleSave: (id: string) => void;
  onSelectItem: (item: JewelryItem) => void;
  onBackToCatalog: () => void;
  onInquire: (item: JewelryItem) => void;
}

interface MediaSlide {
  id: string;
  type: 'image' | 'video';
  src: string;
  isModel?: boolean;
  label: string;
  thumbSrc?: string;
}

function formatAssayDisplay(assay: string, lang: 'ru' | 'en', fallbackMap: Record<string, string>): string {
  if (assay === 'gold-585') return lang === 'ru' ? '585' : '585 (14k)';
  if (assay === 'gold-750') return lang === 'ru' ? '750' : '750 (18k)';
  if (assay === 'silver-925') return '925';
  return fallbackMap[assay] || assay;
}

const EMPTY_SPEC_RE = /^(?:0+|null|none|n\/a|нет|-|—)$/i;

function formatSpecCell(raw?: string): { text: string; empty: boolean } {
  const trimmed = raw?.trim() ?? '';
  if (!trimmed || EMPTY_SPEC_RE.test(trimmed)) {
    return { text: '—', empty: true };
  }
  return { text: trimmed, empty: false };
}

export function ProductPage({
  item,
  allItems,
  catalogFilters,
  savedIds,
  onToggleSave,
  onSelectItem,
  onBackToCatalog,
  onInquire,
}: ProductPageProps) {
  const { lang, t } = useLanguage();
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [collectionOpen, setCollectionOpen] = useState(false);

  const isSaved = savedIds.has(item.id);

  const slides = useMemo<MediaSlide[]>(() => {
    const list: MediaSlide[] = [
      {
        id: 'primary',
        type: 'image',
        src: item.image,
        label: t.modal.viewPiece,
      },
    ];
    if (item.modelImage) {
      list.push({
        id: 'model',
        type: 'image',
        src: item.modelImage,
        isModel: true,
        label: t.modal.viewModel,
      });
    }
    if (item.gallery && item.gallery.length > 0) {
      item.gallery.forEach((url, idx) => {
        if (url !== item.image && url !== item.modelImage) {
          list.push({
            id: `gallery-${idx}`,
            type: 'image',
            src: url,
            label: `${t.modal.viewPiece} ${idx + 2}`,
          });
        }
      });
    }
    if (item.video) {
      list.push({
        id: 'video',
        type: 'video',
        src: item.video,
        label: t.modal.viewVideo,
        thumbSrc: item.modelImage || item.image,
      });
    }
    return list;
  }, [item, t.modal.viewModel, t.modal.viewPiece, t.modal.viewVideo]);

  useEffect(() => {
    setActiveSlideIdx(0);
    setCollectionOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [item.id]);

  const activeSlide = slides[Math.min(activeSlideIdx, slides.length - 1)] || slides[0];

  const handleStepSlide = (delta: -1 | 1) => {
    if (slides.length <= 1) return;
    setActiveSlideIdx((prev) => (prev + delta + slides.length) % slides.length);
  };

  const displayName = lang === 'ru' ? item.name : item.nameEn;
  const displayMetal = lang === 'ru' ? item.metal : item.metalEn;
  const displayStone =
    lang === 'ru' ? item.stone : item.stoneEn || t.catalog.stones[item.stone] || item.stone;
  const displayDesc = lang === 'ru' ? item.description : item.descriptionEn;
  const displayAssay = formatAssayDisplay(item.assay, lang, t.catalog.assayFilters);

  const collectionStoryParagraphs = useMemo(() => {
    const key = item.collection.trim().toLowerCase();
    const matchedCollection = catalogFilters?.collections?.find((opt) => {
      const candidates = [opt.value, opt.labelRu, opt.labelEn].filter(Boolean);
      return candidates.some((c) => c!.trim().toLowerCase() === key);
    });
    if (!matchedCollection) return [];
    const fromSanity =
      lang === 'ru'
        ? matchedCollection.descriptionRu
        : matchedCollection.descriptionEn || matchedCollection.descriptionRu;
    if (!fromSanity?.trim()) return [];
    return fromSanity
      .split(/\n+/)
      .map((p) => p.trim())
      .filter(Boolean);
  }, [catalogFilters?.collections, item.collection, lang]);

  const relatedItems = useMemo(() => {
    const picked: JewelryItem[] = [];
    const seen = new Set<string>([item.id]);

    const addMatch = (candidate?: JewelryItem) => {
      if (!candidate || seen.has(candidate.id)) return;
      seen.add(candidate.id);
      picked.push(candidate);
    };

    if (item.relatedArticles && item.relatedArticles.length > 0) {
      for (const rawArt of item.relatedArticles) {
        const norm = rawArt.trim().toLowerCase();
        if (!norm) continue;
        const found = allItems.find(
          (x) => x.article.trim().toLowerCase() === norm || x.id.trim().toLowerCase() === norm,
        );
        addMatch(found);
      }
    }

    if (item.relatedIds && item.relatedIds.length > 0) {
      for (const id of item.relatedIds) {
        addMatch(allItems.find((x) => x.id === id));
      }
    }

    return picked.slice(0, 8);
  }, [allItems, item]);

  return (
    <div className="pp-page">
      <div className="container pp-container">
        {/* Top Back Link */}
        <div className="pp-topbar">
          <button type="button" className="pp-back" onClick={onBackToCatalog}>
            <ArrowLeft size={15} strokeWidth={1.6} />
            <span>{t.productPage.backToCatalog}</span>
          </button>
        </div>

        {/* Main 2-Column Product Layout */}
        <div className="pp-main">
          {/* LEFT COLUMN: Carousel (Thumbs + Main Stage) & Description Underneath */}
          <div className="pp-left">
            <div className={`pp-gallery ${slides.length > 1 ? 'pp-gallery--multi' : ''}`}>
              {slides.length > 1 && (
                <div className="pp-thumbs" role="tablist" aria-label={t.modal.viewToggleAria}>
                  {slides.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeSlideIdx}
                      aria-label={slide.label}
                      className={`pp-thumb ${idx === activeSlideIdx ? 'is-active' : ''}`}
                      onClick={() => setActiveSlideIdx(idx)}
                    >
                      <img
                        src={slide.type === 'video' ? slide.thumbSrc || item.image : slide.src}
                        alt={slide.label}
                        className={`pp-thumb__img ${slide.isModel ? 'pp-thumb__img--cover' : ''}`}
                      />
                      {slide.type === 'video' && (
                        <span className="pp-thumb__play" aria-hidden="true">
                          <Play size={18} fill="currentColor" strokeWidth={1.5} />
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              )}

              <div className="pp-stage">
                {activeSlide.type === 'video' ? (
                  <video
                    key={activeSlide.src}
                    src={activeSlide.src}
                    className="pp-stage__media pp-stage__media--cover"
                    autoPlay
                    loop
                    muted
                    playsInline
                    controls
                  />
                ) : (
                  <img
                    src={activeSlide.src}
                    alt={`${displayName} — ${displayMetal}`}
                    className={`pp-stage__media ${
                      activeSlide.isModel ? 'pp-stage__media--cover' : ''
                    }`}
                  />
                )}

                {slides.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="pp-stage__arrow pp-stage__arrow--prev"
                      onClick={() => handleStepSlide(-1)}
                      aria-label={t.modal.prevAria}
                    >
                      <svg
                        viewBox="0 0 18 44"
                        fill="none"
                        className="pp-stage__chevron"
                        aria-hidden="true"
                      >
                        <path
                          d="M15 2 L3 22 L15 42"
                          stroke="currentColor"
                          strokeWidth="1.35"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                    <button
                      type="button"
                      className="pp-stage__arrow pp-stage__arrow--next"
                      onClick={() => handleStepSlide(1)}
                      aria-label={t.modal.nextAria}
                    >
                      <svg
                        viewBox="0 0 18 44"
                        fill="none"
                        className="pp-stage__chevron"
                        aria-hidden="true"
                      >
                        <path
                          d="M3 2 L15 22 L3 42"
                          stroke="currentColor"
                          strokeWidth="1.35"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Product Description directly underneath the image (La Vivion style) */}
            {displayDesc && (
              <div className="pp-desc">
                <h2 className="pp-desc__heading">{t.productPage.descriptionTitle}</h2>
                <p className="pp-desc__text">{displayDesc}</p>
              </div>
            )}

            {/* Primary CTA: Contact Us (placed in left column to balance column heights) */}
            <div className="pp-cta-block">
              <button
                type="button"
                className="btn btn--primary pp-cta"
                onClick={() => onInquire(item)}
              >
                <span>{t.productPage.contactUsCta}</span>
                <ArrowRight size={15} strokeWidth={1.65} />
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: Product Data, Stone Specs, Additional Specs & Collection Story */}
          <div className="pp-right">
            {/* Status Row: In Stock / Preorder + Save to Favorites */}
            <div className="pp-status-row">
              <div className="pp-badges">
                <span
                  className={`pp-badge ${
                    item.availability === 'in-stock' ? 'pp-badge--stock' : 'pp-badge--order'
                  }`}
                >
                  <span className="pp-badge__dot" aria-hidden="true" />
                  <span>
                    {item.availability === 'in-stock' ? t.catalog.inStock : t.catalog.preorder}
                  </span>
                </span>
              </div>

              <div className="pp-quick-actions">
                <button
                  type="button"
                  className={`pp-fav-btn ${isSaved ? 'is-saved' : ''}`}
                  onClick={() => onToggleSave(item.id)}
                  aria-pressed={isSaved}
                >
                  <Heart size={15} strokeWidth={1.6} fill={isSaved ? 'currentColor' : 'none'} />
                  <span>{isSaved ? t.modal.saved : t.productPage.addToFavorites}</span>
                </button>
              </div>
            </div>

            {/* Collection + Article + Product Name */}
            <div className="pp-head">
              <span className="pp-collection">
                {t.productPage.collectionLabel(item.collection)}
              </span>
              <p className="pp-article">
                {t.productPage.modelArticle}: <strong>{item.article}</strong>
              </p>
              <h1 className="pp-title">{displayName}</h1>
            </div>

            {/* Static Block 1: Gemstone Characteristics (always visible, all 5 core parameters shown) */}
            <div className="pp-spec-block">
              <h2 className="pp-spec-block__title">
                <Gem size={16} strokeWidth={1.5} className="pp-accordion__icon" />
                <span>{t.productPage.gemSpecsTitle}</span>
              </h2>

              <div className="pp-spec-block__body">
                {(item.gemstoneSpecs && item.gemstoneSpecs.length > 0
                  ? item.gemstoneSpecs
                  : [
                      {
                        stoneName: displayStone,
                        caratWeight: undefined,
                        quantity: undefined,
                        cut: undefined,
                        color: undefined,
                        clarity: undefined,
                      },
                    ]
                ).map((spec, idx) => {
                  const caratCell = formatSpecCell(spec.caratWeight);
                  const qtyCell = formatSpecCell(spec.quantity);
                  const cutCell = formatSpecCell(spec.cut);
                  const colorCell = formatSpecCell(spec.color);
                  const clarityCell = formatSpecCell(spec.clarity);
                  return (
                    <div key={`${spec.stoneName}-${idx}`} className="pp-gem-group">
                      {spec.stoneName && (
                        <div className="pp-gem-group__name">{spec.stoneName}</div>
                      )}
                      <dl className="pp-specs-table">
                        <div className="pp-specs-row">
                          <dt>{t.productPage.specCarat}</dt>
                          <dd className={caratCell.empty ? 'pp-specs-val--empty' : undefined}>
                            {caratCell.text}
                          </dd>
                        </div>
                        <div className="pp-specs-row">
                          <dt>{t.productPage.specQty}</dt>
                          <dd className={qtyCell.empty ? 'pp-specs-val--empty' : undefined}>
                            {qtyCell.text}
                          </dd>
                        </div>
                        <div className="pp-specs-row">
                          <dt>{t.productPage.specCut}</dt>
                          <dd className={cutCell.empty ? 'pp-specs-val--empty' : undefined}>
                            {cutCell.text}
                          </dd>
                        </div>
                        <div className="pp-specs-row">
                          <dt>{t.productPage.specColor}</dt>
                          <dd className={colorCell.empty ? 'pp-specs-val--empty' : undefined}>
                            {colorCell.text}
                          </dd>
                        </div>
                        <div className="pp-specs-row">
                          <dt>{t.productPage.specClarity}</dt>
                          <dd className={clarityCell.empty ? 'pp-specs-val--empty' : undefined}>
                            {clarityCell.text}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Static Block 2: Additional Characteristics (metal, assay, weight, size always shown) */}
            <div className="pp-spec-block">
              <h2 className="pp-spec-block__title">
                <span>{t.productPage.extraSpecsTitle}</span>
              </h2>

              <div className="pp-spec-block__body">
                {(() => {
                  const metalCell = formatSpecCell(displayMetal);
                  const assayCell = formatSpecCell(displayAssay);
                  const weightCell = formatSpecCell(item.weight);
                  const sizeCell = formatSpecCell(item.size);
                  return (
                    <dl className="pp-specs-table">
                      <div className="pp-specs-row">
                        <dt>{t.modal.specMetal}</dt>
                        <dd className={metalCell.empty ? 'pp-specs-val--empty' : undefined}>
                          {metalCell.text}
                        </dd>
                      </div>
                      <div className="pp-specs-row">
                        <dt>{t.catalog.assay}</dt>
                        <dd className={assayCell.empty ? 'pp-specs-val--empty' : undefined}>
                          {assayCell.text}
                        </dd>
                      </div>
                      <div className="pp-specs-row">
                        <dt>{t.productPage.specWeight}</dt>
                        <dd className={weightCell.empty ? 'pp-specs-val--empty' : undefined}>
                          {weightCell.text}
                        </dd>
                      </div>
                      <div className="pp-specs-row">
                        <dt>{t.productPage.specSize}</dt>
                        <dd className={sizeCell.empty ? 'pp-specs-val--empty' : undefined}>
                          {sizeCell.text}
                        </dd>
                      </div>
                    </dl>
                  );
                })()}
              </div>
            </div>

            {/* Accordion 3: Collection Description (collapsible at bottom-right) */}
            {collectionStoryParagraphs.length > 0 && (
              <div className="pp-accordion">
                <button
                  type="button"
                  className="pp-accordion__head"
                  onClick={() => setCollectionOpen((prev) => !prev)}
                  aria-expanded={collectionOpen}
                >
                  <span>{t.productPage.collectionStoryTitle}</span>
                  <ChevronDown
                    size={16}
                    strokeWidth={1.6}
                    className={`pp-accordion__chev ${collectionOpen ? 'is-open' : ''}`}
                  />
                </button>

                {collectionOpen && (
                  <div className="pp-accordion__body pp-collection-story">
                    {collectionStoryParagraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Complete the Look ("ДОПОЛНИТЕ ОБРАЗ") */}
        {relatedItems.length > 0 && (
          <section className="pp-related" aria-label={t.productPage.completeLookTitle}>
            <div className="pp-related__head">
              <h2 className="pp-related__title">{t.productPage.completeLookTitle}</h2>
            </div>

            <div className="pp-related__grid">
              {relatedItems.map((rel) => {
                const relName = lang === 'ru' ? rel.name : rel.nameEn;
                const relStone =
                  lang === 'ru' ? rel.stone : rel.stoneEn || t.catalog.stones[rel.stone] || rel.stone;
                const relSaved = savedIds.has(rel.id);
                return (
                  <article
                    key={rel.id}
                    className={`rb-card ${rel.modelImage ? 'rb-card--has-model' : ''}`}
                  >
                    <div className="rb-card__media-wrap">
                      <button
                        type="button"
                        className="rb-card__media-trigger"
                        onClick={() => onSelectItem(rel)}
                        aria-label={t.catalog.openCardAria(relName)}
                      >
                        <div className="rb-card__media">
                          <img
                            src={rel.image}
                            alt={relName}
                            width={1000}
                            height={1000}
                            loading="lazy"
                            decoding="async"
                            className="rb-card__img rb-card__img--primary"
                          />
                          {rel.modelImage && (
                            <img
                              src={rel.modelImage}
                              alt={t.catalog.itemOnModelAlt(relName)}
                              width={1000}
                              height={1000}
                              loading="lazy"
                              decoding="async"
                              className="rb-card__img rb-card__img--model"
                            />
                          )}
                        </div>
                      </button>

                      <button
                        type="button"
                        className={`rb-card__save ${relSaved ? 'is-saved' : ''}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleSave(rel.id);
                        }}
                        aria-label={relSaved ? t.catalog.saveRemoveAria : t.catalog.saveAddAria}
                        aria-pressed={relSaved}
                      >
                        <Heart
                          size={15}
                          strokeWidth={1.65}
                          fill={relSaved ? 'currentColor' : 'none'}
                        />
                      </button>
                    </div>

                    <button
                      type="button"
                      className="rb-card__body"
                      onClick={() => onSelectItem(rel)}
                    >
                      <span className="rb-card__stone">{relStone}</span>
                      <h3 className="rb-card__title">{relName}</h3>
                      <div className="rb-card__footer">
                        <span className="rb-card__meta">
                          <span
                            className={`rb-card__dot ${
                              rel.availability === 'in-stock'
                                ? 'rb-card__dot--stock'
                                : 'rb-card__dot--order'
                            }`}
                            aria-hidden="true"
                          />
                          <span className="rb-card__status">
                            {rel.availability === 'in-stock'
                              ? t.catalog.inStock
                              : t.catalog.preorder}
                          </span>
                          <span className="rb-card__sep">·</span>
                          <span className="rb-card__article">{rel.article}</span>
                        </span>
                        <ArrowRight size={15} strokeWidth={1.55} className="rb-card__arrow" />
                      </div>
                    </button>

                    <span className="rb-card__accent-bar" aria-hidden="true" />
                  </article>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
