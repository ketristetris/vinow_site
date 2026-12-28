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

const ItemModal = lazy(() =>
  import('./components/ItemModal').then((m) => ({ default: m.ItemModal })),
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

export default function App() {
  const { lang, t } = useLanguage();
  const { items: catalogItems, siteMedia, catalogFilters } = useJewelryCatalog();
  const [activeSection, setActiveSection] = useState<SectionId>('hero');
  const [scrolled, setScrolled] = useState(false);
  const [selectedItem, setSelectedItem] = useState<JewelryItem | null>(null);
  const [savedIds, setSavedIds] = useState<Set<string>>(() => loadSavedIds());
  const [savedDrawerOpen, setSavedDrawerOpen] = useState(false);
  const [prefilledInquiry, setPrefilledInquiry] = useState('');
  const [brandFilterRequest, setBrandFilterRequest] = useState<{
    brand: JewelryBrand;
    token: number;
  } | null>(null);
  const navLockRef = useRef<{ target: SectionId; until: number } | null>(null);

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
    try {
      window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(Array.from(savedIds)));
    } catch {
      // ignore storage errors
    }
  }, [savedIds]);

  useEffect(() => {
    const ids: SectionId[] = ['hero', 'catalog', 'map', 'contacts'];
    let rafId = 0;

    const computeScrollState = () => {
      rafId = 0;
      const y = window.scrollY;
      const heroEl = document.getElementById('hero');
      const heroThreshold = heroEl ? Math.max(120, heroEl.offsetHeight - 96) : 120;
      setScrolled(y >= heroThreshold);

      // Respect deliberate click-navigation while smooth scrolling to target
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

      if (y < 40) {
        setActiveSection('hero');
        return;
      }

      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll > 0 && y >= maxScroll - 24) {
        setActiveSection('contacts');
        return;
      }

      // Use getBoundingClientRect().top (immune to position: relative wrappers like .lower-stage)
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
  }, []);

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
  }, []);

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

  const handleStepModal = useCallback(
    (delta: -1 | 1) => {
      if (!selectedItem || catalogItems.length === 0) return;
      const idx = catalogItems.findIndex((item) => item.id === selectedItem.id);
      if (idx === -1) return;
      const nextIdx = (idx + delta + catalogItems.length) % catalogItems.length;
      setSelectedItem(catalogItems[nextIdx]);
    },
    [selectedItem, catalogItems],
  );

  const handleSelectNavSection = useCallback((id: SectionId) => {
    navLockRef.current = { target: id, until: Date.now() + 850 };
    setActiveSection(id);
  }, []);

  const handleSelectBrandFromHeader = useCallback((brand: JewelryBrand) => {
    setBrandFilterRequest({ brand, token: Date.now() });
    navLockRef.current = { target: 'catalog', until: Date.now() + 850 };
    setActiveSection('catalog');
    const catalogEl = document.getElementById('catalog');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const scrollToContactsWithInquiry = useCallback((text: string) => {
    setPrefilledInquiry(text);
    setSelectedItem(null);
    setSavedDrawerOpen(false);
    navLockRef.current = { target: 'contacts', until: Date.now() + 850 };
    setActiveSection('contacts');
    const contactsEl = document.getElementById('contacts');
    if (contactsEl) {
      contactsEl.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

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
        onSelectSection={handleSelectNavSection}
        onSelectBrand={handleSelectBrandFromHeader}
      />

      <main className="site-main">
        <HeroSlide
          heroVideoUrl={siteMedia?.heroVideo}
          heroVideoIceUrl={siteMedia?.heroVideoIce}
        />

        <CatalogSection
          items={catalogItems}
          filterConfig={catalogFilters}
          brandFilterRequest={brandFilterRequest}
          catalogVideos={{
            first: siteMedia?.catalogVideoFirst,
            second: siteMedia?.catalogVideoSecond,
            tiles: siteMedia?.catalogVideoTiles,
          }}
          savedIds={savedIds}
          onToggleSave={toggleSave}
          onSelectItem={setSelectedItem}
          onInquireBoutique={handleInquireBoutique}
        />

        <div className="lower-stage">
          <LowerBackdrop />

          <MapSection />

          <ContactsSection
            prefilledInquiry={prefilledInquiry}
            onClearInquiry={() => setPrefilledInquiry('')}
          />
        </div>
      </main>

      <Suspense fallback={null}>
        {selectedItem && (
          <ItemModal
            item={selectedItem}
            isSaved={savedIds.has(selectedItem.id)}
            onClose={() => setSelectedItem(null)}
            onPrev={() => handleStepModal(-1)}
            onNext={() => handleStepModal(1)}
            onToggleSave={toggleSave}
            onInquire={handleInquireItem}
          />
        )}

        {savedDrawerOpen && (
          <SavedDrawer
            open={savedDrawerOpen}
            items={savedItems}
            onClose={() => setSavedDrawerOpen(false)}
            onRemove={toggleSave}
            onSelectItem={setSelectedItem}
            onBookSelection={handleBookSelection}
          />
        )}
      </Suspense>
    </>
  );
}
