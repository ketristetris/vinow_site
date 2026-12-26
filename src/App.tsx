import { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import { JewelryItem } from './data/products';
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
    const handleScroll = () => {
      const y = window.scrollY;
      const heroEl = document.getElementById('hero');
      const heroThreshold = heroEl ? Math.max(120, heroEl.offsetHeight - 96) : 120;
      setScrolled(y >= heroThreshold);

      const mid = y + window.innerHeight * 0.4;
      const ids: SectionId[] = ['hero', 'catalog', 'map', 'contacts'];
      let current: SectionId = 'hero';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= mid) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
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

  const scrollToContactsWithInquiry = useCallback((text: string) => {
    setPrefilledInquiry(text);
    setSelectedItem(null);
    setSavedDrawerOpen(false);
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
      />

      <main className="site-main">
        <HeroSlide
          heroVideoUrl={siteMedia?.heroVideo}
          heroVideoIceUrl={siteMedia?.heroVideoIce}
        />

        <CatalogSection
          items={catalogItems}
          filterConfig={catalogFilters}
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
