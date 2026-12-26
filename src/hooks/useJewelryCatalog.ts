import { useEffect, useState } from 'react';
import { JEWELRY_ITEMS, JewelryItem } from '../data/products';
import { fetchSanityJewelryItems } from '../lib/sanity';

/**
 * Loads live jewelry items from Sanity CMS (srjgdlm7 / production).
 * Starts immediately with local JEWELRY_ITEMS so the catalog renders with zero flash
 * and safely falls back when Sanity is empty or offline.
 */
export function useJewelryCatalog(): {
  items: JewelryItem[];
  source: 'local' | 'sanity';
} {
  const [items, setItems] = useState<JewelryItem[]>(JEWELRY_ITEMS);
  const [source, setSource] = useState<'local' | 'sanity'>('local');

  useEffect(() => {
    const controller = new AbortController();

    fetchSanityJewelryItems(controller.signal)
      .then((remoteItems) => {
        if (remoteItems && remoteItems.length > 0) {
          setItems(remoteItems);
          setSource('sanity');
        }
      })
      .catch(() => {
        // Keep local fallback seamlessly if offline or CORS not yet configured
      });

    return () => controller.abort();
  }, []);

  return { items, source };
}
