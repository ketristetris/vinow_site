import { useEffect, useState } from 'react';
import { JEWELRY_ITEMS, JewelryItem } from '../data/products';
import {
  SanityCatalogFiltersConfig,
  SanitySiteMedia,
  fetchSanityCatalogFilters,
  fetchSanityJewelryItems,
  fetchSanitySiteMedia,
} from '../lib/sanity';

/**
 * Loads live jewelry items, site videos, and filter settings from Sanity CMS (srjgdlm7 / production).
 * Starts immediately with local JEWELRY_ITEMS so the catalog renders with zero flash
 * and safely falls back when Sanity is empty or offline.
 */
export function useJewelryCatalog(): {
  items: JewelryItem[];
  siteMedia: SanitySiteMedia | null;
  catalogFilters: SanityCatalogFiltersConfig | null;
  source: 'local' | 'sanity';
} {
  const [items, setItems] = useState<JewelryItem[]>(JEWELRY_ITEMS);
  const [siteMedia, setSiteMedia] = useState<SanitySiteMedia | null>(null);
  const [catalogFilters, setCatalogFilters] = useState<SanityCatalogFiltersConfig | null>(null);
  const [source, setSource] = useState<'local' | 'sanity'>('local');

  useEffect(() => {
    const controller = new AbortController();

    Promise.allSettled([
      fetchSanityJewelryItems(controller.signal),
      fetchSanitySiteMedia(controller.signal),
      fetchSanityCatalogFilters(controller.signal),
    ]).then(([itemsResult, mediaResult, filtersResult]) => {
      if (
        itemsResult.status === 'fulfilled' &&
        itemsResult.value &&
        itemsResult.value.length > 0
      ) {
        setItems(itemsResult.value);
        setSource('sanity');
      }
      if (mediaResult.status === 'fulfilled' && mediaResult.value) {
        setSiteMedia(mediaResult.value);
      }
      if (filtersResult.status === 'fulfilled' && filtersResult.value) {
        setCatalogFilters(filtersResult.value);
      }
    });

    return () => controller.abort();
  }, []);

  return { items, siteMedia, catalogFilters, source };
}
