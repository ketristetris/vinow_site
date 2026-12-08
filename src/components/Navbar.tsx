import { useState } from 'react';
import { Heart, Menu, Phone, X } from 'lucide-react';
import { BOUTIQUE_INFO } from '../data/products';
import { VinowLogo } from './BrandMarks';
import './Navbar.css';

export type SectionId = 'hero' | 'collection' | 'map' | 'contacts';

interface NavbarProps {
  activeSection: SectionId;
  scrolled: boolean;
  savedCount: number;
  onOpenSaved: () => void;
}

const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: 'hero', label: 'Главная' },
  { id: 'collection', label: 'Изделия' },
  { id: 'map', label: 'Карта' },
  { id: 'contacts', label: 'Контакты' },
];

export function Navbar({ activeSection, scrolled, savedCount, onOpenSaved }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const isLightBar = scrolled;

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className={`navbar ${isLightBar ? 'navbar--scrolled' : 'navbar--hero'}`}>
      <div className="container navbar__inner">
        <a href="#hero" className="navbar__brand" aria-label="VINOW JEWELRY — на главную">
          <VinowLogo
            layout="horizontal"
            tone={isLightBar ? 'espresso' : 'ivory'}
            className="navbar__logo"
          />
        </a>

        <nav className="navbar__nav" aria-label="Основная навигация">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`navbar__link ${activeSection === item.id ? 'is-active' : ''}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <a href={BOUTIQUE_INFO.phoneHref} className="navbar__phone">
            <Phone size={14} strokeWidth={1.4} />
            <span>{BOUTIQUE_INFO.phoneDisplay}</span>
          </a>

          <button
            type="button"
            className="navbar__saved-btn"
            onClick={onOpenSaved}
            aria-label={`Избранные украшения (${savedCount})`}
            title="Избранное"
          >
            <Heart
              size={16}
              strokeWidth={1.4}
              fill={savedCount > 0 ? 'currentColor' : 'none'}
            />
            {savedCount > 0 && <span className="navbar__saved-count">{savedCount}</span>}
          </button>

          <button
            type="button"
            className="navbar__burger"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} strokeWidth={1.4} /> : <Menu size={20} strokeWidth={1.4} />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down menu */}
      <div className={`navbar__mobile ${mobileOpen ? 'is-open' : ''}`}>
        <div className="container navbar__mobile-inner">
          <nav className="navbar__mobile-links" aria-label="Мобильная навигация">
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={handleNavClick}
                className={`navbar__mobile-link ${activeSection === item.id ? 'is-active' : ''}`}
              >
                <span className="navbar__mobile-num">0{idx + 1}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>
          <div className="navbar__mobile-footer">
            <a href={BOUTIQUE_INFO.phoneHref} className="navbar__mobile-phone">
              {BOUTIQUE_INFO.phoneDisplay}
            </a>
            <span className="navbar__mobile-addr">{BOUTIQUE_INFO.addressShort}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
