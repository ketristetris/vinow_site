import { useCallback, useEffect, useState } from 'react';
import type { JewelryItem } from '../data/products';
import {
  SanityCatalogFiltersConfig,
  SanitySiteMedia,
  fetchSanityCatalogFilters,
  fetchSanityJewelryItems,
  fetchSanitySiteMedia,
} from '../lib/sanity';

/**
 * Loads live jewelry items, site videos, and filter settings strictly from Sanity CMS (srjgdlm7 / production).
 * Never substitutes hardcoded local placeholder items.
 */
export function useJewelryCatalog(): {
  items: JewelryItem[];
  siteMedia: SanitySiteMedia | null;
  catalogFilters: SanityCatalogFiltersConfig | null;
  loading: boolean;
  error: boolean;
  reload: () => void;
} {
  const [items, setItems] = useState<JewelryItem[]>([]);
  const [siteMedia, setSiteMedia] = useState<SanitySiteMedia | null>(null);
  const [catalogFilters, setCatalogFilters] = useState<SanityCatalogFiltersConfig | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [reloadToken, setReloadToken] = useState(0);

  const reload = useCallback(() => {
    setReloadToken((n) => n + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(false);

    Promise.allSettled([
      fetchSanityJewelryItems(controller.signal),
      fetchSanitySiteMedia(controller.signal),
      fetchSanityCatalogFilters(controller.signal),
    ]).then(([itemsResult, mediaResult, filtersResult]) => {
      if (controller.signal.aborted) return;

      if (itemsResult.status === 'fulfilled') {
        setItems(itemsResult.value);
        setError(false);
      } else {
        setItems([]);
        setError(true);
      }

      if (mediaResult.status === 'fulfilled' && mediaResult.value) {
        setSiteMedia(mediaResult.value);
      }
      if (filtersResult.status === 'fulfilled' && filtersResult.value) {
        setCatalogFilters(filtersResult.value);
      }
      setLoading(false);
    });

    return () => controller.abort();
  }, [reloadToken]);

  return { items, siteMedia, catalogFilters, loading, error, reload };
}
