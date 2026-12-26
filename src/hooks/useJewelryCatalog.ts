import { useEffect, useState } from 'react';
import { JEWELRY_ITEMS, JewelryItem } from '../data/products';
import {
  SanitySiteMedia,
  fetchSanityJewelryItems,
  fetchSanitySiteMedia,
} from '../lib/sanity';

/**
 * Loads live jewelry items and site videos from Sanity CMS (srjgdlm7 / production).
 * Starts immediately with local JEWELRY_ITEMS so the catalog renders with zero flash
 * and safely falls back when Sanity is empty or offline.
 */
export function useJewelryCatalog(): {
  items: JewelryItem[];
  siteMedia: SanitySiteMedia | null;
  source: 'local' | 'sanity';
} {
  const [items, setItems] = useState<JewelryItem[]>(JEWELRY_ITEMS);
  const [siteMedia, setSiteMedia] = useState<SanitySiteMedia | null>(null);
  const [source, setSource] = useState<'local' | 'sanity'>('local');

  useEffect(() => {
    const controller = new AbortController();

    Promise.allSettled([
      fetchSanityJewelryItems(controller.signal),
      fetchSanitySiteMedia(controller.signal),
    ]).then(([itemsResult, mediaResult]) => {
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
    });

    return () => controller.abort();
  }, []);

  return { items, siteMedia, source };
}
