import type {
  AssayFilterId,
  AvailabilityStatus,
  JewelryBrand,
  JewelryCategory,
  JewelryCollection,
  JewelryItem,
  JewelryStone,
  MetalFilterId,
  StoneFilterId,
} from '../data/products';

export const SANITY_PROJECT_ID =
  (import.meta.env.VITE_SANITY_PROJECT_ID as string | undefined)?.trim() || 'srjgdlm7';
export const SANITY_DATASET =
  (import.meta.env.VITE_SANITY_DATASET as string | undefined)?.trim() || 'production';
const SANITY_API_VERSION = '2025-01-01';

export interface SanitySiteMedia {
  heroVideo?: string;
  heroVideoIce?: string;
  catalogVideoFirst?: string;
  catalogVideoSecond?: string;
}

const JEWELRY_GROQ_QUERY = `*[_type == "jewelryItem"] | order(coalesce(orderRank, 999) asc, _createdAt asc) {
  "id": coalesce(slug.current, _id),
  article,
  brand,
  name,
  nameEn,
  category,
  categoryLabel,
  categoryLabelEn,
  availability,
  stone,
  stoneFilters,
  collection,
  metal,
  metalEn,
  metalFilters,
  assay,
  finish,
  finishEn,
  description,
  descriptionEn,
  "imageUrl": image.asset->url,
  "modelImageUrl": modelImage.asset->url,
  "videoUrl": video.asset->url
}`;

const SITE_MEDIA_GROQ_QUERY = `*[_type == "siteMedia"] | order(_updatedAt desc)[0] {
  "heroVideo": heroVideo.asset->url,
  "heroVideoIce": heroVideoIce.asset->url,
  "catalogVideoFirst": catalogVideoFirst.asset->url,
  "catalogVideoSecond": catalogVideoSecond.asset->url
}`;

interface SanityRawJewelryItem {
  id?: string;
  article?: string;
  brand?: JewelryBrand;
  name?: string;
  nameEn?: string;
  category?: Exclude<JewelryCategory, 'all'>;
  categoryLabel?: string;
  categoryLabelEn?: string;
  availability?: AvailabilityStatus;
  stone?: JewelryStone;
  stoneFilters?: StoneFilterId[];
  collection?: JewelryCollection;
  metal?: string;
  metalEn?: string;
  metalFilters?: MetalFilterId[];
  assay?: AssayFilterId;
  finish?: string;
  finishEn?: string;
  description?: string;
  descriptionEn?: string;
  imageUrl?: string;
  modelImageUrl?: string;
  videoUrl?: string;
}

const DEFAULT_CATEGORY_LABELS: Record<
  Exclude<JewelryCategory, 'all'>,
  { ru: string; en: string }
> = {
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
  // Keep studio jewelry packshots uncropped on crisp white square canvas
  return `${url}${sep}w=1000&h=1000&fit=fill&bg=ffffff&auto=format&q=90`;
}

function mapSanityItem(raw: SanityRawJewelryItem): JewelryItem | null {
  if (!raw.id || !raw.name || !raw.imageUrl) return null;
  const category: Exclude<JewelryCategory, 'all'> =
    raw.category && raw.category in DEFAULT_CATEGORY_LABELS ? raw.category : 'rings';
  const catDefaults = DEFAULT_CATEGORY_LABELS[category];

  return {
    id: raw.id,
    article: raw.article?.trim() || raw.id.toUpperCase(),
    brand: raw.brand === 'VINOW' ? 'VINOW' : 'ROBERTO BRAVO',
    name: raw.name.trim(),
    nameEn: raw.nameEn?.trim() || raw.name.trim(),
    category,
    categoryLabel: raw.categoryLabel?.trim() || catDefaults.ru,
    categoryLabelEn: raw.categoryLabelEn?.trim() || catDefaults.en,
    availability: raw.availability === 'preorder' ? 'preorder' : 'in-stock',
    stone: raw.stone || 'Голубые бриллианты',
    stoneFilters:
      Array.isArray(raw.stoneFilters) && raw.stoneFilters.length > 0
        ? raw.stoneFilters
        : ['blue-diamond'],
    collection: raw.collection === 'Salsa' ? 'Salsa' : 'Naviblue',
    metal: raw.metal?.trim() || 'Белое золото 585°',
    metalEn: raw.metalEn?.trim() || '14k White Gold',
    metalFilters:
      Array.isArray(raw.metalFilters) && raw.metalFilters.length > 0
        ? raw.metalFilters
        : ['white-gold'],
    assay: raw.assay || 'gold-585',
    finish: raw.finish?.trim() || '',
    finishEn: raw.finishEn?.trim() || raw.finish?.trim() || '',
    description: raw.description?.trim() || '',
    descriptionEn: raw.descriptionEn?.trim() || raw.description?.trim() || '',
    image: formatSanitySquareImage(raw.imageUrl, false),
    modelImage: raw.modelImageUrl ? formatSanitySquareImage(raw.modelImageUrl, true) : undefined,
    video: raw.videoUrl || undefined,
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

  const mapped = json.result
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
