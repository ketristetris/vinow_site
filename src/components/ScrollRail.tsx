import { SectionId } from './Navbar';
import './ScrollRail.css';

interface ScrollRailProps {
  activeSection: SectionId;
  scrollProgress: number;
}

const SLIDES: { id: SectionId; num: string; label: string }[] = [
  { id: 'hero', num: '01', label: 'Старт' },
  { id: 'collection', num: '02', label: 'Изделия' },
  { id: 'map', num: '03', label: 'Карта' },
  { id: 'contacts', num: '04', label: 'Контакты' },
];

export function ScrollRail({ activeSection, scrollProgress }: ScrollRailProps) {
  const isDarkSlide = activeSection === 'hero' || activeSection === 'contacts';
  const activeIndex = SLIDES.findIndex((s) => s.id === activeSection);

  return (
    <aside
      className={`scroll-rail ${isDarkSlide ? 'scroll-rail--light' : 'scroll-rail--dark'}`}
      aria-label="Навигация по разделам"
    >
      <div className="scroll-rail__counter">
        <span>{SLIDES[Math.max(0, activeIndex)].num}</span>
        <span className="scroll-rail__slash">/</span>
        <span className="scroll-rail__total">04</span>
      </div>

      <div className="scroll-rail__track">
        <div
          className="scroll-rail__fill"
          style={{ height: `${Math.min(100, Math.max(4, scrollProgress * 100))}%` }}
        />
      </div>

      <nav className="scroll-rail__dots">
        {SLIDES.map((slide) => (
          <a
            key={slide.id}
            href={`#${slide.id}`}
            className={`scroll-rail__item ${activeSection === slide.id ? 'is-active' : ''}`}
            aria-label={slide.label}
          >
            <span className="scroll-rail__tooltip">{slide.label}</span>
            <span className="scroll-rail__tick" />
          </a>
        ))}
      </nav>
    </aside>
  );
}
