import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Gem,
  Heart,
  MapPin,
  MessageSquare,
  Play,
  Share2,
  Truck,
} from 'lucide-react';
import { JewelryItem } from '../data/products';
import { useLanguage } from '../i18n/LanguageContext';
import './ProductPage.css';

interface ProductPageProps {
  item: JewelryItem;
  allItems: JewelryItem[];
  savedIds: Set<string>;
  onToggleSave: (id: string) => void;
  onSelectItem: (item: JewelryItem) => void;
  onBackToCatalog: () => void;
  onInquire: (item: JewelryItem) => void;
  onInquireDelivery: (item: JewelryItem) => void;
  onVisitBoutique: () => void;
}

interface MediaSlide {
  id: string;
  type: 'image' | 'video';
  src: string;
  isModel?: boolean;
  label: string;
  thumbSrc?: string;
}

const DEFAULT_COLLECTION_STORIES: Record<string, { ru: string[]; en: string[] }> = {
  salsa: {
    ru: [
      'Коллекция Salsa от ROBERTO BRAVO – это настоящий танец страсти и грации, воплощенный в ювелирных украшениях. Здесь каждый бриллиант буквально оживает, играя в такт ритму ваших движений. Уникальная конструкция подвижных элементов позволяет камням свободно вращаться и переливаться, создавая эффект непрерывного танца света и тени.',
      'Каждый элемент коллекции – будь то кольцо, серьги, колье или браслет – создан с особой тщательностью и вниманием к деталям. Они идеально подойдут как для вечернего выхода, так и для ежедневного ношения, добавляя вашему образу нотку роскоши и шарма. Погрузитесь в ритм жизни вместе с коллекцией Salsa от Roberto Bravo и почувствуйте, как ваши украшения начинают танцевать вместе с вами!',
      'С каждым шагом она по-новому писала свою любовь... И трепещущие тела сошлись в танце.',
    ],
    en: [
      'The Salsa collection by ROBERTO BRAVO is a true dance of passion and grace captured in fine jewelry. Every diamond comes alive, shimmering in rhythm with your every movement. Its signature mobile setting allows the stones to float and catch the light continuously.',
      'Each piece — ring, earrings, necklace, or bangle — is crafted with meticulous attention to detail for both evening occasions and refined everyday wear.',
      'With every step, she wrote her love story anew... and trembling silhouettes met in a dance.',
    ],
  },
  naviblue: {
    ru: [
      'Коллекция Naviblue от ROBERTO BRAVO вдохновлена глубиной океана и лёгкостью порхающих бабочек. Насыщенные голубые бриллианты в графичной оправе из белого золота и чёрного родия создают завораживающий контраст света и цвета.',
      'Каждое украшение коллекции создаётся вручную мастерами бренда, объединяя природную пластику линий с безупречной ювелирной закрепкой паве.',
    ],
    en: [
      'The Naviblue collection by ROBERTO BRAVO draws inspiration from deep ocean blues and the effortless grace of butterflies. Vivid blue diamonds set in white gold and graphic black rhodium create a mesmerizing interplay of color and light.',
      'Each piece is handcrafted by master jewelers, pairing organic silhouettes with intricate pavé craftsmanship.',
    ],
  },
};

function formatAssayDisplay(assay: string, lang: 'ru' | 'en', fallbackMap: Record<string, string>): string {
  if (assay === 'gold-585') return lang === 'ru' ? '585' : '585 (14k)';
  if (assay === 'gold-750') return lang === 'ru' ? '750' : '750 (18k)';
  if (assay === 'silver-925') return '925';
  return fallbackMap[assay] || assay;
}

export function ProductPage({
  item,
  allItems,
  savedIds,
  onToggleSave,
  onSelectItem,
  onBackToCatalog,
  onInquire,
  onInquireDelivery,
  onVisitBoutique,
}: ProductPageProps) {
  const { lang, t } = useLanguage();
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [stonesOpen, setStonesOpen] = useState(true);
  const [specsOpen, setSpecsOpen] = useState(true);
  const [collectionOpen, setCollectionOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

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
    setStonesOpen(true);
    setSpecsOpen(true);
    setCollectionOpen(false);
    setCopiedLink(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [item.id]);

  const activeSlide = slides[Math.min(activeSlideIdx, slides.length - 1)] || slides[0];

  const handleStepSlide = (delta: -1 | 1) => {
    if (slides.length <= 1) return;
    setActiveSlideIdx((prev) => (prev + delta + slides.length) % slides.length);
  };

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const displayName = lang === 'ru' ? item.name : item.nameEn;
  const displayCat = lang === 'ru' ? item.categoryLabel : item.categoryLabelEn;
  const displayMetal = lang === 'ru' ? item.metal : item.metalEn;
  const displayStone =
    lang === 'ru' ? item.stone : item.stoneEn || t.catalog.stones[item.stone] || item.stone;
  const displayFinish = lang === 'ru' ? item.finish : item.finishEn;
  const displayDesc = lang === 'ru' ? item.description : item.descriptionEn;
  const displayAssay = formatAssayDisplay(item.assay, lang, t.catalog.assayFilters);

  const collectionStoryParagraphs = useMemo(() => {
    const custom =
      lang === 'ru'
        ? item.collectionDescription
        : item.collectionDescriptionEn || item.collectionDescription;
    if (custom) {
      return custom
        .split(/\n+/)
        .map((p) => p.trim())
        .filter(Boolean);
    }
    const key = item.collection.trim().toLowerCase();
    const preset = DEFAULT_COLLECTION_STORIES[key];
    if (preset) return lang === 'ru' ? preset.ru : preset.en;
    return [];
  }, [item.collection, item.collectionDescription, item.collectionDescriptionEn, lang]);

  const relatedItems = useMemo(() => {
    if (item.relatedIds && item.relatedIds.length > 0) {
      const explicit = item.relatedIds
        .map((id) => allItems.find((x) => x.id === id))
        .filter((x): x is JewelryItem => Boolean(x && x.id !== item.id));
      if (explicit.length > 0) return explicit.slice(0, 4);
    }
    // Auto-select companion pieces from the same collection, preferring complementary categories (ring -> earrings/bracelet/necklace)
    const others = allItems.filter((x) => x.id !== item.id);
    const sameCollection = others.filter(
      (x) => x.collection.toLowerCase() === item.collection.toLowerCase(),
    );
    const complementary = sameCollection.filter((x) => x.category !== item.category);
    const sameCategory = sameCollection.filter((x) => x.category === item.category);
    const rest = others.filter(
      (x) => x.collection.toLowerCase() !== item.collection.toLowerCase(),
    );
    return [...complementary, ...sameCategory, ...rest].slice(0, 4);
  }, [allItems, item]);

  return (
    <div className="pp-page">
      <div className="container pp-container">
        {/* Top Back Link & Breadcrumbs */}
        <div className="pp-topbar">
          <button type="button" className="pp-back" onClick={onBackToCatalog}>
            <ArrowLeft size={15} strokeWidth={1.6} />
            <span>{t.productPage.backToCatalog}</span>
          </button>

          <nav className="pp-crumbs" aria-label="Breadcrumb">
            <button type="button" className="pp-crumbs__link" onClick={onBackToCatalog}>
              {t.nav.catalog}
            </button>
            <span className="pp-crumbs__sep">/</span>
            <span className="pp-crumbs__node">{item.collection}</span>
            <span className="pp-crumbs__sep">/</span>
            <span className="pp-crumbs__current">{displayCat}</span>
          </nav>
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
                          <Play size={13} fill="currentColor" strokeWidth={1.5} />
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
                      <ChevronLeft size={19} strokeWidth={1.6} />
                    </button>
                    <button
                      type="button"
                      className="pp-stage__arrow pp-stage__arrow--next"
                      onClick={() => handleStepSlide(1)}
                      aria-label={t.modal.nextAria}
                    >
                      <ChevronRight size={19} strokeWidth={1.6} />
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
          </div>

          {/* RIGHT COLUMN: Product Data, CTA, Stone Specs, Additional Specs & Collection Story */}
          <div className="pp-right">
            {/* Status Row: In Stock / Preorder + Save to Favorites + Share */}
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
                <span className="pp-badge pp-badge--brand">{item.brand}</span>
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

                <button
                  type="button"
                  className="pp-share-btn"
                  onClick={handleCopyShareLink}
                  aria-label={t.productPage.shareAria}
                  title={copiedLink ? t.productPage.linkCopied : t.productPage.shareAria}
                >
                  {copiedLink ? <Check size={15} strokeWidth={1.8} /> : <Share2 size={15} strokeWidth={1.6} />}
                </button>
              </div>
            </div>

            {/* Collection + Category + Title + Article */}
            <div className="pp-head">
              <span className="pp-collection">
                {t.productPage.collectionLabel(item.collection)} · {displayCat}
              </span>
              <h1 className="pp-title">{displayName}</h1>
              <p className="pp-article">
                {t.productPage.modelArticle}: <strong>{item.article}</strong>
              </p>
            </div>

            {/* Primary CTA: Contact Us */}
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

            {/* Accordion 1: Gemstone Characteristics */}
            <div className="pp-accordion">
              <button
                type="button"
                className="pp-accordion__head"
                onClick={() => setStonesOpen((prev) => !prev)}
                aria-expanded={stonesOpen}
              >
                <span className="pp-accordion__title-wrap">
                  <Gem size={16} strokeWidth={1.5} className="pp-accordion__icon" />
                  <span>{t.productPage.gemSpecsTitle}</span>
                </span>
                <ChevronDown
                  size={16}
                  strokeWidth={1.6}
                  className={`pp-accordion__chev ${stonesOpen ? 'is-open' : ''}`}
                />
              </button>

              {stonesOpen && (
                <div className="pp-accordion__body">
                  {item.gemstoneSpecs && item.gemstoneSpecs.length > 0 ? (
                    item.gemstoneSpecs.map((spec, idx) => (
                      <div key={`${spec.stoneName}-${idx}`} className="pp-gem-group">
                        <div className="pp-gem-group__name">{spec.stoneName}</div>
                        <dl className="pp-specs-table">
                          {spec.caratWeight && (
                            <div className="pp-specs-row">
                              <dt>{t.productPage.specCarat}</dt>
                              <dd>{spec.caratWeight}</dd>
                            </div>
                          )}
                          {spec.quantity && (
                            <div className="pp-specs-row">
                              <dt>{t.productPage.specQty}</dt>
                              <dd>{spec.quantity}</dd>
                            </div>
                          )}
                          {spec.cut && (
                            <div className="pp-specs-row">
                              <dt>{t.productPage.specCut}</dt>
                              <dd>{spec.cut}</dd>
                            </div>
                          )}
                          {spec.color && (
                            <div className="pp-specs-row">
                              <dt>{t.productPage.specColor}</dt>
                              <dd>{spec.color}</dd>
                            </div>
                          )}
                          {spec.clarity && (
                            <div className="pp-specs-row">
                              <dt>{t.productPage.specClarity}</dt>
                              <dd>{spec.clarity}</dd>
                            </div>
                          )}
                        </dl>
                      </div>
                    ))
                  ) : (
                    <dl className="pp-specs-table">
                      <div className="pp-specs-row">
                        <dt>{t.modal.specStones}</dt>
                        <dd>{displayStone}</dd>
                      </div>
                      {displayFinish && (
                        <div className="pp-specs-row">
                          <dt>{t.modal.specDetails}</dt>
                          <dd>{displayFinish}</dd>
                        </div>
                      )}
                    </dl>
                  )}
                </div>
              )}
            </div>

            {/* Accordion 2: Additional Characteristics */}
            <div className="pp-accordion">
              <button
                type="button"
                className="pp-accordion__head"
                onClick={() => setSpecsOpen((prev) => !prev)}
                aria-expanded={specsOpen}
              >
                <span>{t.productPage.extraSpecsTitle}</span>
                <ChevronDown
                  size={16}
                  strokeWidth={1.6}
                  className={`pp-accordion__chev ${specsOpen ? 'is-open' : ''}`}
                />
              </button>

              {specsOpen && (
                <div className="pp-accordion__body">
                  <dl className="pp-specs-table">
                    <div className="pp-specs-row">
                      <dt>{t.modal.specMetal}</dt>
                      <dd>{displayMetal}</dd>
                    </div>
                    <div className="pp-specs-row">
                      <dt>{t.catalog.assay}</dt>
                      <dd>{displayAssay}</dd>
                    </div>
                    {item.weight && (
                      <div className="pp-specs-row">
                        <dt>{t.productPage.specWeight}</dt>
                        <dd>{item.weight}</dd>
                      </div>
                    )}
                    {item.size && (
                      <div className="pp-specs-row">
                        <dt>{t.productPage.specSize}</dt>
                        <dd>{item.size}</dd>
                      </div>
                    )}
                    {displayFinish && item.gemstoneSpecs && item.gemstoneSpecs.length > 0 && (
                      <div className="pp-specs-row">
                        <dt>{t.modal.specDetails}</dt>
                        <dd>{displayFinish}</dd>
                      </div>
                    )}
                  </dl>
                </div>
              )}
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

      {/* Fixed Bottom Service Bar */}
      <div className="pp-service-bar" role="region" aria-label={t.productPage.serviceBarAria}>
        <div className="container pp-service-bar__inner">
          <button
            type="button"
            className="pp-service-bar__item"
            onClick={() => onInquire(item)}
          >
            <MessageSquare size={15} strokeWidth={1.5} />
            <span>{t.productPage.serviceConsultation}</span>
          </button>

          <span className="pp-service-bar__sep" aria-hidden="true" />

          <button
            type="button"
            className="pp-service-bar__item"
            onClick={() => onInquireDelivery(item)}
          >
            <Truck size={15} strokeWidth={1.5} />
            <span>{t.productPage.serviceDelivery}</span>
          </button>

          <span className="pp-service-bar__sep" aria-hidden="true" />

          <button type="button" className="pp-service-bar__item" onClick={onVisitBoutique}>
            <MapPin size={15} strokeWidth={1.5} />
            <span>{t.productPage.serviceBoutique}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
