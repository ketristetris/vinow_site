import { type MouseEvent, useState } from 'react';
import { Heart, Menu, Phone, X } from 'lucide-react';
import { BOUTIQUE_INFO, JewelryBrand } from '../data/products';
import { RB_MONOGRAM } from '../data/rbLogoPaths';
import { VINOW_V_EMBLEM } from '../data/vinowLogoPaths';
import { Language, useLanguage } from '../i18n/LanguageContext';
import './Navbar.css';

export type SectionId = 'hero' | 'catalog' | 'map' | 'contacts';

interface NavbarProps {
  activeSection: SectionId;
  scrolled: boolean;
  savedCount: number;
  onOpenSaved: () => void;
  onSelectSection?: (id: SectionId) => void;
  onSelectBrand?: (brand: JewelryBrand) => void;
}

const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'ru', label: 'RU' },
  { code: 'en', label: 'EN' },
];

export function Navbar({
  activeSection,
  scrolled,
  savedCount,
  onOpenSaved,
  onSelectSection,
  onSelectBrand,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();
  const headerBrandText = lang === 'en' ? 'VIKTORIA BRAVO' : 'ВИКТОРИЯ БРАВО';

  const navItems: { id: SectionId; label: string }[] = [
    { id: 'hero', label: t.nav.hero },
    { id: 'catalog', label: t.nav.catalog },
    { id: 'map', label: t.nav.map },
    { id: 'contacts', label: t.nav.contacts },
  ];

  const handleNavClick = (id: SectionId, event?: MouseEvent<HTMLAnchorElement>) => {
    if (onSelectSection) {
      event?.preventDefault();
      onSelectSection(id);
    }
    setMobileOpen(false);
  };

  const handleBrandEmblemClick = (brand: JewelryBrand) => {
    onSelectBrand?.(brand);
    setMobileOpen(false);
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : 'navbar--hero'}`}>
      <div className="container navbar__inner">
        <div className="navbar__brand">
          <div className="rb-header-lockup">
            <a
              href="#hero"
              className="rb-header-lockup__home"
              aria-label={t.brand.homeAria}
              onClick={(e) => handleNavClick('hero', e)}
            >
              <span className="rb-header-lockup__text">{headerBrandText}</span>
            </a>

            <span className="rb-header-lockup__divider" aria-hidden="true" />

            <div className="rb-header-lockup__icons">
              <button
                type="button"
                className="rb-header-lockup__icon-btn"
                onClick={() => handleBrandEmblemClick('VINOW')}
                aria-label={lang === 'ru' ? 'Перейти в каталог бренда VINOW' : 'View VINOW catalog'}
                title={lang === 'ru' ? 'Смотреть бренд VINOW в каталоге' : 'Filter catalog by VINOW'}
              >
                <svg
                  viewBox={`0 0 ${VINOW_V_EMBLEM.width} ${VINOW_V_EMBLEM.height}`}
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="rb-header-lockup__icon rb-header-lockup__icon--v"
                  aria-hidden="true"
                >
                  <path d={VINOW_V_EMBLEM.d} fill="currentColor" />
                </svg>
              </button>

              <button
                type="button"
                className="rb-header-lockup__icon-btn"
                onClick={() => handleBrandEmblemClick('ROBERTO BRAVO')}
                aria-label={
                  lang === 'ru'
                    ? 'Перейти в каталог бренда ROBERTO BRAVO'
                    : 'View ROBERTO BRAVO catalog'
                }
                title={
                  lang === 'ru'
                    ? 'Смотреть бренд ROBERTO BRAVO в каталоге'
                    : 'Filter catalog by ROBERTO BRAVO'
                }
              >
                <svg
                  viewBox={`0 0 ${RB_MONOGRAM.width} ${RB_MONOGRAM.height}`}
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="rb-header-lockup__icon rb-header-lockup__icon--rb"
                  aria-hidden="true"
                >
                  <path d={RB_MONOGRAM.d} fill="currentColor" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <nav className="navbar__nav" aria-label={t.nav.aria}>
          {navItems.slice(0, 3).map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(item.id, e)}
              className={`navbar__link ${activeSection === item.id ? 'is-active' : ''}`}
            >
              {item.label}
            </a>
          ))}
          <a href="./about.html" className="navbar__link">
            {t.nav.about}
          </a>
          {navItems.slice(3).map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(item.id, e)}
              className={`navbar__link ${activeSection === item.id ? 'is-active' : ''}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <a href={BOUTIQUE_INFO.phoneHref} className="navbar__phone">
            <Phone size={15} strokeWidth={1.6} className="navbar__phone-icon" />
            <span>{BOUTIQUE_INFO.phoneDisplay}</span>
          </a>

          <button
            type="button"
            className={`navbar__saved-btn ${savedCount > 0 ? 'has-items' : ''}`}
            onClick={onOpenSaved}
            aria-label={t.nav.savedAria(savedCount)}
            title={t.nav.savedTitle}
          >
            <Heart
              size={16}
              strokeWidth={1.55}
              fill={savedCount > 0 ? 'currentColor' : 'none'}
            />
            {savedCount > 0 && <span className="navbar__saved-count">{savedCount}</span>}
          </button>

          <button
            type="button"
            className="navbar__burger"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={21} strokeWidth={1.6} /> : <Menu size={21} strokeWidth={1.6} />}
          </button>

          {/* Minimalist text-only RU / EN switcher tucked at the extreme right edge */}
          <div className="navbar__lang" role="group" aria-label={t.nav.langSwitcherAria}>
            {LANGUAGES.map((item, idx) => (
              <span key={item.code} className="navbar__lang-entry">
                {idx > 0 && (
                  <span className="navbar__lang-sep" aria-hidden="true">
                    /
                  </span>
                )}
                <button
                  type="button"
                  className={`navbar__lang-btn ${lang === item.code ? 'is-active' : ''}`}
                  onClick={() => setLang(item.code)}
                  aria-pressed={lang === item.code}
                >
                  {item.label}
                </button>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile slide-down menu */}
      <div className={`navbar__mobile ${mobileOpen ? 'is-open' : ''}`}>
        <div className="container navbar__mobile-inner">
          <nav className="navbar__mobile-links" aria-label={t.nav.mobileAria}>
            {navItems.slice(0, 3).map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(item.id, e)}
                className={`navbar__mobile-link ${activeSection === item.id ? 'is-active' : ''}`}
              >
                <span>{item.label}</span>
              </a>
            ))}
            <a
              href="./about.html"
              onClick={() => setMobileOpen(false)}
              className="navbar__mobile-link"
            >
              <span>{t.nav.about}</span>
            </a>
            {navItems.slice(3).map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(item.id, e)}
                className={`navbar__mobile-link ${activeSection === item.id ? 'is-active' : ''}`}
              >
                <span>{item.label}</span>
              </a>
            ))}
          </nav>
          <div className="navbar__mobile-footer">
            <div className="navbar__mobile-lang" role="group" aria-label={t.nav.langSwitcherAria}>
              {LANGUAGES.map((item, idx) => (
                <span key={item.code} className="navbar__lang-entry">
                  {idx > 0 && (
                    <span className="navbar__lang-sep" aria-hidden="true">
                      /
                    </span>
                  )}
                  <button
                    type="button"
                    className={`navbar__lang-btn ${lang === item.code ? 'is-active' : ''}`}
                    onClick={() => setLang(item.code)}
                    aria-pressed={lang === item.code}
                  >
                    {item.label}
                  </button>
                </span>
              ))}
            </div>
            <a href={BOUTIQUE_INFO.phoneHref} className="navbar__mobile-phone">
              {BOUTIQUE_INFO.phoneDisplay}
            </a>
            <span className="navbar__mobile-addr">
              {lang === 'ru' ? BOUTIQUE_INFO.addressShort : BOUTIQUE_INFO.addressShortEn}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
