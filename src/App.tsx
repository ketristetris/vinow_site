import { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import { JEWELRY_ITEMS, JewelryItem } from './data/products';
import { Preloader } from './components/Preloader';
import { Navbar, SectionId } from './components/Navbar';
import { ScrollRail } from './components/ScrollRail';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { HeroSlide } from './components/HeroSlide';
import { CollectionSection } from './components/CollectionSection';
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
  const [activeSection, setActiveSection] = useState<SectionId>('hero');
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedItem, setSelectedItem] = useState<JewelryItem | null>(null);
  const [savedIds, setSavedIds] = useState<Set<string>>(() => loadSavedIds());
  const [savedDrawerOpen, setSavedDrawerOpen] = useState(false);
  const [prefilledInquiry, setPrefilledInquiry] = useState('');

  const heroItems = useMemo(
    () => JEWELRY_ITEMS.filter((item) => item.featuredInHero),
    [],
  );

  const savedItems = useMemo(
    () => JEWELRY_ITEMS.filter((item) => savedIds.has(item.id)),
    [savedIds],
  );

  // Persist wishlist
  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(Array.from(savedIds)));
    } catch {
      // ignore storage errors
    }
  }, [savedIds]);

  // Track scroll progress & active header state
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      setScrollProgress(Math.min(1, Math.max(0, y / maxScroll)));

      // Determine active slide cleanly by viewport midline
      const mid = y + window.innerHeight * 0.42;
      const ids: SectionId[] = ['hero', 'collection', 'map', 'contacts'];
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

  // Scroll-reveal observer for refined editorial entrances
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
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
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
      if (!selectedItem) return;
      const idx = JEWELRY_ITEMS.findIndex((item) => item.id === selectedItem.id);
      if (idx === -1) return;
      const nextIdx = (idx + delta + JEWELRY_ITEMS.length) % JEWELRY_ITEMS.length;
      setSelectedItem(JEWELRY_ITEMS[nextIdx]);
    },
    [selectedItem],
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
      scrollToContactsWithInquiry(`${item.name} (Арт. ${item.article})`);
    },
    [scrollToContactsWithInquiry],
  );

  const handleBookSelection = useCallback(
    (items: JewelryItem[]) => {
      const summary = items.map((i) => `${i.name} (${i.article})`).join(', ');
      scrollToContactsWithInquiry(`Примерка подборки: ${summary}`);
    },
    [scrollToContactsWithInquiry],
  );

  return (
    <>
      <Preloader durationMs={1500} />
      <AmbientBackdrop />

      <Navbar
        activeSection={activeSection}
        scrolled={scrolled}
        savedCount={savedIds.size}
        onOpenSaved={() => setSavedDrawerOpen(true)}
      />

      <ScrollRail activeSection={activeSection} scrollProgress={scrollProgress} />

      <main className="site-main">
        <HeroSlide featuredItems={heroItems} onSelectItem={setSelectedItem} />

        <CollectionSection
          savedIds={savedIds}
          onToggleSave={toggleSave}
          onSelectItem={setSelectedItem}
        />

        <MapSection />

        <ContactsSection
          prefilledInquiry={prefilledInquiry}
          onClearInquiry={() => setPrefilledInquiry('')}
        />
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
