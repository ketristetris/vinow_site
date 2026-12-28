import type {
  AvailabilityStatus,
  ExtraSpec,
  GemstoneSpec,
  JewelryItem,
} from '../data/products';

export const SANITY_PROJECT_ID =
  (import.meta.env.VITE_SANITY_PROJECT_ID as string | undefined)?.trim() || 'srjgdlm7';
export const SANITY_DATASET =
  (import.meta.env.VITE_SANITY_DATASET as string | undefined)?.trim() || 'production';
const SANITY_API_VERSION = '2025-01-01';

export interface SanityCatalogVideoTile {
  src: string;
  side?: 'right' | 'left' | 'full';
  afterCard?: number;
  title?: string;
}

export interface SanitySiteMedia {
  heroVideo?: string;
  heroVideoIce?: string;
  catalogVideoFirst?: string;
  catalogVideoSecond?: string;
  catalogVideoTiles?: SanityCatalogVideoTile[];
}

export interface SanityFilterOption {
  value: string;
  labelRu: string;
  labelEn?: string;
  swatchColor?: string;
  descriptionRu?: string;
  descriptionEn?: string;
}

export interface SanityCatalogFiltersConfig {
  showBrand?: boolean;
  showCollection?: boolean;
  showCategory?: boolean;
  showStone?: boolean;
  showMetal?: boolean;
  showAssay?: boolean;
  brands?: SanityFilterOption[];
  collections?: SanityFilterOption[];
  categories?: SanityFilterOption[];
  stones?: SanityFilterOption[];
  metals?: SanityFilterOption[];
  assays?: SanityFilterOption[];
}

const JEWELRY_GROQ_QUERY = `*[_type == "jewelryItem"] | order(orderRank asc, _createdAt asc) {
  "id": coalesce(slug.current, _id),
  orderRank,
  article,
  brand,
  name,
  nameEn,
  category,
  categoryLabel,
  categoryLabelEn,
  availability,
  stone,
  stoneEn,
  stoneFilters,
  collection,
  metal,
  metalEn,
  metalFilters,
  assay,
  weight,
  size,
  finish,
  finishEn,
  extraSpecs[] {
    label,
    value,
    labelEn,
    valueEn
  },
  description,
  descriptionEn,
  collectionDescription,
  collectionDescriptionEn,
  gemstoneSpecs[] {
    stoneName,
    caratWeight,
    quantity,
    cut,
    color,
    clarity
  },
  "imageUrl": image.asset->url,
  "modelImageUrl": modelImage.asset->url,
  "galleryUrls": gallery[].asset->url,
  "videoUrl": video.asset->url,
  "relatedIds": relatedItems[]->slug.current,
  relatedArticles
}`;

const SITE_MEDIA_GROQ_QUERY = `*[_type == "siteMedia"] | order(_updatedAt desc)[0] {
  "heroVideo": heroVideo.asset->url,
  "heroVideoIce": heroVideoIce.asset->url,
  "catalogVideoFirst": catalogVideoFirst.asset->url,
  "catalogVideoSecond": catalogVideoSecond.asset->url,
  "catalogVideoTiles": catalogVideoTiles[defined(video.asset->url)] {
    "src": video.asset->url,
    side,
    afterCard,
    title
  }
}`;

const CATALOG_FILTERS_GROQ_QUERY = `*[_type == "catalogFilters"] | order(_updatedAt desc)[0] {
  showBrand,
  showCollection,
  showCategory,
  showStone,
  showMetal,
  showAssay,
  brands[] { value, labelRu, labelEn },
  collections[] { value, labelRu, labelEn, descriptionRu, descriptionEn },
  categories[] { value, labelRu, labelEn },
  stones[] { value, labelRu, labelEn, swatchColor },
  metals[] { value, labelRu, labelEn, swatchColor },
  assays[] { value, labelRu, labelEn }
}`;

interface SanityRawJewelryItem {
  id?: string;
  orderRank?: number;
  article?: string;
  brand?: string;
  name?: string;
  nameEn?: string;
  category?: string;
  categoryLabel?: string;
  categoryLabelEn?: string;
  availability?: AvailabilityStatus;
  stone?: string;
  stoneEn?: string;
  stoneFilters?: string[];
  collection?: string;
  metal?: string;
  metalEn?: string;
  metalFilters?: string[];
  assay?: string;
  weight?: string;
  size?: string;
  finish?: string;
  finishEn?: string;
  extraSpecs?: ExtraSpec[];
  description?: string;
  descriptionEn?: string;
  collectionDescription?: string;
  collectionDescriptionEn?: string;
  gemstoneSpecs?: GemstoneSpec[];
  imageUrl?: string;
  modelImageUrl?: string;
  galleryUrls?: string[];
  videoUrl?: string;
  relatedIds?: string[];
  relatedArticles?: string[];
}

const DEFAULT_CATEGORY_LABELS: Record<string, { ru: string; en: string }> = {
  rings: { ru: 'Кольцо', en: 'Ring' },
  earrings: { ru: 'Серьги', en: 'Earrings' },
  necklaces: { ru: 'Колье', en: 'Necklace' },
  bracelets: { ru: 'Браслет', en: 'Bracelet' },
};

function formatSanitySquareImage(url: string, isModel = false): string {
  const sep = url.includes('?') ? '&' : '?';
  if (isModel) {
    return `${url}${sep}w=1000&h=1000&fit=crop&auto=format&q=88`;
  }
  return `${url}${sep}w=1000&h=1000&fit=fill&bg=ffffff&auto=format&q=90`;
}

function cleanStringArray(list?: string[]): string[] {
  if (!Array.isArray(list)) return [];
  return list.map((x) => (typeof x === 'string' ? x.trim() : '')).filter(Boolean);
}

function mapSanityItem(raw: SanityRawJewelryItem): JewelryItem | null {
  if (!raw.id || !raw.name || !raw.imageUrl) return null;

  const category = raw.category?.trim() || 'rings';
  const catDefaults = DEFAULT_CATEGORY_LABELS[category] || { ru: category, en: category };
  const stone = raw.stone?.trim() || 'Без вставок';
  const stoneFilters = cleanStringArray(raw.stoneFilters);
  const metal = raw.metal?.trim() || 'Белое золото 585°';
  const metalFilters = cleanStringArray(raw.metalFilters);

  return {
    id: raw.id,
    article: raw.article?.trim() || raw.id.toUpperCase(),
    brand: raw.brand?.trim() || 'ROBERTO BRAVO',
    name: raw.name.trim(),
    nameEn: raw.nameEn?.trim() || raw.name.trim(),
    category,
    categoryLabel: raw.categoryLabel?.trim() || catDefaults.ru,
    categoryLabelEn: raw.categoryLabelEn?.trim() || catDefaults.en,
    availability: raw.availability === 'preorder' ? 'preorder' : 'in-stock',
    stone,
    stoneEn: raw.stoneEn?.trim() || undefined,
    stoneFilters: stoneFilters.length > 0 ? stoneFilters : [stone],
    collection: raw.collection?.trim() || 'Salsa',
    metal,
    metalEn: raw.metalEn?.trim() || metal,
    metalFilters: metalFilters.length > 0 ? metalFilters : [metal],
    assay: raw.assay?.trim() || 'gold-585',
    weight: raw.weight?.trim() || undefined,
    size: raw.size?.trim() || undefined,
    finish: raw.finish?.trim() || '',
    finishEn: raw.finishEn?.trim() || raw.finish?.trim() || '',
    extraSpecs:
      Array.isArray(raw.extraSpecs) && raw.extraSpecs.length > 0
        ? raw.extraSpecs
            .filter((s) => Boolean(s?.label?.trim() && s?.value?.trim()))
            .map((s) => ({
              label: s.label.trim(),
              value: s.value.trim(),
              labelEn: s.labelEn?.trim() || undefined,
              valueEn: s.valueEn?.trim() || undefined,
            }))
        : undefined,
    description: raw.description?.trim() || '',
    descriptionEn: raw.descriptionEn?.trim() || raw.description?.trim() || '',
    collectionDescription: raw.collectionDescription?.trim() || undefined,
    collectionDescriptionEn: raw.collectionDescriptionEn?.trim() || undefined,
    gemstoneSpecs:
      Array.isArray(raw.gemstoneSpecs) && raw.gemstoneSpecs.length > 0
        ? raw.gemstoneSpecs.filter((g) => Boolean(g?.stoneName))
        : undefined,
    image: formatSanitySquareImage(raw.imageUrl, false),
    modelImage: raw.modelImageUrl ? formatSanitySquareImage(raw.modelImageUrl, true) : undefined,
    gallery:
      Array.isArray(raw.galleryUrls) && raw.galleryUrls.length > 0
        ? raw.galleryUrls
            .filter((u): u is string => typeof u === 'string' && u.length > 0)
            .map((u) => formatSanitySquareImage(u, false))
        : undefined,
    video: raw.videoUrl || undefined,
    relatedIds:
      Array.isArray(raw.relatedIds) && raw.relatedIds.length > 0
        ? raw.relatedIds.filter((id): id is string => typeof id === 'string' && id.length > 0)
        : undefined,
    relatedArticles:
      Array.isArray(raw.relatedArticles) && raw.relatedArticles.length > 0
        ? raw.relatedArticles
            .flatMap((entry) => (typeof entry === 'string' ? entry.split(/[,;\n]+/) : []))
            .map((a) => a.trim())
            .filter(Boolean)
        : undefined,
  };
}

function buildSanityEndpoint(groq: string): string {
  return `https://${SANITY_PROJECT_ID}.apicdn.sanity.io/v${SANITY_API_VERSION}/data/query/${SANITY_DATASET}?query=${encodeURIComponent(
    groq,
  )}`;
}

export async function fetchSanityJewelryItems(
  signal?: AbortSignal,
): Promise<JewelryItem[] | null> {
  if (!SANITY_PROJECT_ID || !SANITY_DATASET) return null;

  const res = await fetch(buildSanityEndpoint(JEWELRY_GROQ_QUERY), { signal });
  if (!res.ok) return null;

  const json = (await res.json()) as { result?: SanityRawJewelryItem[] };
  if (!Array.isArray(json.result) || json.result.length === 0) return null;

  const sorted = [...json.result].sort(
    (a, b) => (a.orderRank ?? 999) - (b.orderRank ?? 999),
  );
  const mapped = sorted
    .map(mapSanityItem)
    .filter((item): item is JewelryItem => item !== null);

  return mapped.length > 0 ? mapped : null;
}

export async function fetchSanitySiteMedia(
  signal?: AbortSignal,
): Promise<SanitySiteMedia | null> {
  if (!SANITY_PROJECT_ID || !SANITY_DATASET) return null;

  const res = await fetch(buildSanityEndpoint(SITE_MEDIA_GROQ_QUERY), { signal });
  if (!res.ok) return null;

  const json = (await res.json()) as { result?: SanitySiteMedia | null };
  return json.result ?? null;
}

export async function fetchSanityCatalogFilters(
  signal?: AbortSignal,
): Promise<SanityCatalogFiltersConfig | null> {
  if (!SANITY_PROJECT_ID || !SANITY_DATASET) return null;

  const res = await fetch(buildSanityEndpoint(CATALOG_FILTERS_GROQ_QUERY), { signal });
  if (!res.ok) return null;

  const json = (await res.json()) as { result?: SanityCatalogFiltersConfig | null };
  return json.result ?? null;
}
