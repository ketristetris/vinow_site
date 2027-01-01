import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { JewelryBrand, JewelryItem } from './data/products';
import { useJewelryCatalog } from './hooks/useJewelryCatalog';
import { useLanguage } from './i18n/LanguageContext';
import { Preloader } from './components/Preloader';
import { Navbar, SectionId } from './components/Navbar';
import { HeroSlide } from './components/HeroSlide';
import { CatalogSection } from './components/CatalogSection';
import { LowerBackdrop } from './components/LowerBackdrop';
import { MapSection } from './components/MapSection';
import { ContactsSection } from './components/ContactsSection';

const ProductPage = lazy(() =>
  import('./components/ProductPage').then((m) => ({ default: m.ProductPage })),
);
const SavedDrawer = lazy(() =>
  import('./components/SavedDrawer').then((m) => ({ default: m.SavedDrawer })),
);

const SAVED_STORAGE_KEY = 'vinow-jewelry-saved';

function loadSavedIds(): Set<string> {
  try {
    const raw = window.localStorage.getItem(SAVED_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed.filter((x) => typeof x === 'string')) : new Set();
  } catch {
    return new Set();
  }
}

function readProductIdFromUrl(): string | null {
  try {
    const id = new URLSearchParams(window.location.search).get('product');
    return id ? id.trim() : null;
  } catch {
    return null;
  }
}

function writeProductIdToUrl(productId: string | null) {
  try {
    const url = new URL(window.location.href);
    if (productId) {
      url.searchParams.set('product', productId);
      url.hash = '';
    } else {
      url.searchParams.delete('product');
    }
    window.history.pushState({ productId }, '', url.toString());
  } catch {
    // ignore history API errors
  }
}

export default function App() {
  const { lang, t } = useLanguage();
  const {
    items: catalogItems,
    siteMedia,
    catalogFilters,
    loading: catalogLoading,
    error: catalogError,
    reload: reloadCatalog,
  } = useJewelryCatalog();
  const [activeSection, setActiveSection] = useState<SectionId>('hero');
  const [scrolled, setScrolled] = useState(false);
  const [activeProductId, setActiveProductId] = useState<string | null>(() =>
    readProductIdFromUrl(),
  );
  const [savedIds, setSavedIds] = useState<Set<string>>(() => loadSavedIds());
  const [savedDrawerOpen, setSavedDrawerOpen] = useState(false);
  const [prefilledInquiry, setPrefilledInquiry] = useState('');
  const [brandFilterRequest, setBrandFilterRequest] = useState<{
    brand: JewelryBrand;
    token: number;
  } | null>(null);
  const navLockRef = useRef<{ target: SectionId; until: number } | null>(null);
  const pendingScrollTargetRef = useRef<SectionId | null>(null);

  const activeProduct = useMemo(
    () => (activeProductId ? catalogItems.find((item) => item.id === activeProductId) ?? null : null),
    [activeProductId, catalogItems],
  );

  const savedItems = useMemo(
    () => catalogItems.filter((item) => savedIds.has(item.id)),
    [catalogItems, savedIds],
  );

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const theme = params.get('theme');
    if (theme === 'ice' || theme === 'midnight-ice') {
      document.documentElement.setAttribute('data-theme', 'midnight-ice');
    } else if (theme === 'espresso') {
      document.documentElement.removeAttribute('data-theme');
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setActiveProductId(readProductIdFromUrl());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (activeProduct) {
      const name = lang === 'ru' ? activeProduct.name : activeProduct.nameEn;
      const brandSuffix = lang === 'ru' ? 'ВИКТОРИЯ БРАВО' : 'VIKTORIA BRAVO';
      document.title = `${name} — ${brandSuffix}`;
    } else {
      document.title = t.docTitle;
    }
  }, [activeProduct, lang, t.docTitle]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(Array.from(savedIds)));
    } catch {
      // ignore storage errors
    }
  }, [savedIds]);

  // Execute any queued scroll-to-section once main landing view mounts back from a ProductPage
  useEffect(() => {
    if (activeProduct) return;
    const target = pendingScrollTargetRef.current;
    if (!target) return;
    pendingScrollTargetRef.current = null;
    window.requestAnimationFrame(() => {
      if (target === 'hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }, [activeProduct]);

  useEffect(() => {
    const ids: SectionId[] = activeProduct
      ? ['catalog', 'contacts']
      : ['hero', 'catalog', 'map', 'contacts'];
    let rafId = 0;

    const computeScrollState = () => {
      rafId = 0;
      const y = window.scrollY;

      if (activeProduct) {
        setScrolled(true);
      } else {
        const heroEl = document.getElementById('hero');
        const heroThreshold = heroEl ? Math.max(120, heroEl.offsetHeight - 96) : 120;
        setScrolled(y >= heroThreshold);
      }

      const lock = navLockRef.current;
      if (lock) {
        const targetEl = document.getElementById(lock.target);
        const arrived =
          targetEl != null && Math.abs(targetEl.getBoundingClientRect().top) <= 120;
        if (arrived || Date.now() >= lock.until) {
          navLockRef.current = null;
        } else {
          setActiveSection(lock.target);
          return;
        }
      }

      if (activeProduct) {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        if (maxScroll > 0 && y >= maxScroll - 24) {
          setActiveSection('contacts');
          return;
        }
        const contactsEl = document.getElementById('contacts');
        const triggerY = Math.max(120, Math.min(window.innerHeight * 0.4, 340));
        if (contactsEl && contactsEl.getBoundingClientRect().top <= triggerY) {
          setActiveSection('contacts');
        } else {
          setActiveSection('catalog');
        }
        return;
      }

      if (y < 40) {
        setActiveSection('hero');
        return;
      }

      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll > 0 && y >= maxScroll - 24) {
        setActiveSection('contacts');
        return;
      }

      const triggerY = Math.max(120, Math.min(window.innerHeight * 0.35, 300));
      let current: SectionId = 'hero';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= triggerY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(computeScrollState);
      }
    };

    const releaseNavLock = () => {
      navLockRef.current = null;
    };

    computeScrollState();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    window.addEventListener('wheel', releaseNavLock, { passive: true });
    window.addEventListener('touchstart', releaseNavLock, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('wheel', releaseNavLock);
      window.removeEventListener('touchstart', releaseNavLock);
    };
  }, [activeProduct]);

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px 120px 0px' },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeProduct?.id]);

  const toggleSave = useCallback((id: string) => {
    setSavedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const openProductPage = useCallback((item: JewelryItem) => {
    setSavedDrawerOpen(false);
    setActiveProductId(item.id);
    writeProductIdToUrl(item.id);
  }, []);

  const navigateHomeToSection = useCallback(
    (id: SectionId) => {
      navLockRef.current = { target: id, until: Date.now() + 850 };
      setActiveSection(id);
      if (activeProductId) {
        // Contacts slide lives right inside the product page — scroll directly to it without leaving the item
        if (id === 'contacts') {
          document.getElementById('contacts')?.scrollIntoView({ behavior: 'smooth' });
          return;
        }
        pendingScrollTargetRef.current = id;
        setActiveProductId(null);
        writeProductIdToUrl(null);
      } else if (id === 'hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [activeProductId],
  );

  const handleSelectBrandFromHeader = useCallback(
    (brand: JewelryBrand) => {
      setBrandFilterRequest({ brand, token: Date.now() });
      navigateHomeToSection('catalog');
    },
    [navigateHomeToSection],
  );

  const scrollToContactsWithInquiry = useCallback(
    (text: string) => {
      setPrefilledInquiry(text);
      setSavedDrawerOpen(false);
      navigateHomeToSection('contacts');
    },
    [navigateHomeToSection],
  );

  const handleInquireItem = useCallback(
    (item: JewelryItem) => {
      const displayName = lang === 'ru' ? item.name : item.nameEn;
      scrollToContactsWithInquiry(t.inquiries.singleItem(displayName, item.article));
    },
    [lang, t, scrollToContactsWithInquiry],
  );

  const handleBookSelection = useCallback(
    (items: JewelryItem[]) => {
      const summary = items
        .map((i) => `${lang === 'ru' ? i.name : i.nameEn} (${i.article})`)
        .join(', ');
      scrollToContactsWithInquiry(t.inquiries.selection(summary));
    },
    [lang, t, scrollToContactsWithInquiry],
  );

  const handleInquireBoutique = useCallback(() => {
    scrollToContactsWithInquiry(t.inquiries.boutique);
  }, [t, scrollToContactsWithInquiry]);

  return (
    <>
      <Preloader durationMs={1150} />

      <Navbar
        activeSection={activeSection}
        scrolled={scrolled}
        savedCount={savedIds.size}
        onOpenSaved={() => setSavedDrawerOpen(true)}
        onSelectSection={navigateHomeToSection}
        onSelectBrand={handleSelectBrandFromHeader}
      />

      {activeProduct ? (
        <main className="site-main">
          <Suspense fallback={null}>
            <ProductPage
              item={activeProduct}
              allItems={catalogItems}
              catalogFilters={catalogFilters}
              savedIds={savedIds}
              onToggleSave={toggleSave}
              onSelectItem={openProductPage}
              onBackToCatalog={() => navigateHomeToSection('catalog')}
              onInquire={handleInquireItem}
            />
          </Suspense>

          <div className="lower-stage">
            <LowerBackdrop />

            <ContactsSection
              prefilledInquiry={prefilledInquiry}
              onClearInquiry={() => setPrefilledInquiry('')}
              onLogoClick={() => navigateHomeToSection('hero')}
            />
          </div>
        </main>
      ) : activeProductId && catalogLoading ? (
        <main className="site-main" style={{ minHeight: '100svh', backgroundColor: '#ffffff' }} />
      ) : (
        <main className="site-main">
          <HeroSlide
            heroVideoUrl={siteMedia?.heroVideo}
            heroVideoIceUrl={siteMedia?.heroVideoIce}
          />

          <CatalogSection
            items={catalogItems}
            loading={catalogLoading}
            loadError={catalogError}
            onRetry={reloadCatalog}
            filterConfig={catalogFilters}
            brandFilterRequest={brandFilterRequest}
            catalogVideos={{
              first: siteMedia?.catalogVideoFirst,
              second: siteMedia?.catalogVideoSecond,
              tiles: siteMedia?.catalogVideoTiles,
            }}
            savedIds={savedIds}
            onToggleSave={toggleSave}
            onSelectItem={openProductPage}
            onInquireBoutique={handleInquireBoutique}
          />

          <div className="lower-stage">
            <LowerBackdrop />

            <MapSection />

            <ContactsSection
              prefilledInquiry={prefilledInquiry}
              onClearInquiry={() => setPrefilledInquiry('')}
              onLogoClick={() => navigateHomeToSection('hero')}
            />
          </div>
        </main>
      )}

      <Suspense fallback={null}>
        {savedDrawerOpen && (
          <SavedDrawer
            open={savedDrawerOpen}
            items={savedItems}
            onClose={() => setSavedDrawerOpen(false)}
            onRemove={toggleSave}
            onSelectItem={openProductPage}
            onBookSelection={handleBookSelection}
          />
        )}
      </Suspense>
    </>
  );
}
