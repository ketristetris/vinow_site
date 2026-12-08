import { FormEvent, useEffect, useState } from 'react';
import { ArrowUp, ArrowUpRight, CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { BOUTIQUE_INFO } from '../data/products';
import { ButterflyPatternWatermark, VinowLogo } from './BrandMarks';
import './ContactsSection.css';

interface ContactsSectionProps {
  prefilledInquiry: string;
  onClearInquiry: () => void;
}

export function ContactsSection({
  prefilledInquiry,
  onClearInquiry,
}: ContactsSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefilledInquiry) {
      setMessage(prefilledInquiry);
      setSubmitted(false);
    }
  }, [prefilledInquiry]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setName('');
    setPhone('');
    setMessage('');
    onClearInquiry();
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="contacts" className="contacts">
      <div className="contacts__pattern" aria-hidden="true">
        <ButterflyPatternWatermark />
      </div>

      <div className="container contacts__container">
        <header className="contacts__header reveal">
          <span className="section-kicker section-kicker--light">04 / Контакты</span>
          <h2 className="section-title contacts__title">Свяжитесь с нами</h2>
        </header>

        <div className="brand-rule brand-rule--light contacts__rule" />

        <div className="contacts__grid reveal">
          {/* Left: Direct boutique contact coordinates */}
          <div className="contacts__info">
            <div className="contacts__phone-block">
              <span className="contacts__label">Телефон и запись</span>
              <a href={BOUTIQUE_INFO.phoneHref} className="contacts__phone">
                {BOUTIQUE_INFO.phoneDisplay}
              </a>
            </div>

            <div className="contacts__details">
              <div className="contacts__detail-row">
                <span className="contacts__label">Адрес бутика</span>
                <p className="contacts__value">{BOUTIQUE_INFO.addressFull}</p>
                <span className="contacts__sub">{BOUTIQUE_INFO.complex} · {BOUTIQUE_INFO.metroPrimary}</span>
              </div>

              <div className="contacts__detail-row">
                <span className="contacts__label">Часы работы</span>
                <p className="contacts__value">{BOUTIQUE_INFO.hours}</p>
              </div>

              <div className="contacts__detail-row">
                <span className="contacts__label">Мессенджеры</span>
                <div className="contacts__messengers">
                  <a
                    href={BOUTIQUE_INFO.telegramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contacts__messenger-link"
                  >
                    <Send size={14} strokeWidth={1.4} />
                    <span>Telegram</span>
                    <ArrowUpRight size={13} strokeWidth={1.4} />
                  </a>
                  <a
                    href={BOUTIQUE_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contacts__messenger-link"
                  >
                    <MessageCircle size={14} strokeWidth={1.4} />
                    <span>WhatsApp</span>
                    <ArrowUpRight size={13} strokeWidth={1.4} />
                  </a>
                </div>
              </div>
            </div>

            <p className="contacts__quote">
              «{BOUTIQUE_INFO.slogan}» — поможем подобрать размер, проверим наличие
              украшения или подготовим подарочный комплект к вашему визиту.
            </p>
          </div>

          {/* Right: Laconic Concierge Form */}
          <div className="contacts__form-card">
            {submitted ? (
              <div className="contacts__success">
                <CheckCircle2 size={34} strokeWidth={1.25} className="contacts__success-icon" />
                <h3 className="contacts__success-title">Запрос отправлен</h3>
                <p className="contacts__success-text">
                  Благодарим, {name}. Консультант VINOW JEWELRY свяжется с вами в ближайшее
                  время по номеру <strong>{phone}</strong>.
                </p>
                {message && (
                  <p className="contacts__success-note">Ваш запрос: {message}</p>
                )}
                <button
                  type="button"
                  className="btn btn--ghost-light"
                  onClick={handleReset}
                >
                  Отправить ещё один запрос
                </button>
              </div>
            ) : (
              <form className="contacts__form" onSubmit={handleSubmit}>
                <div className="contacts__form-head">
                  <h3 className="contacts__form-title">Примерка и наличие</h3>
                  <p className="contacts__form-sub">
                    Оставьте контакты — мы перезвоним и подготовим выбранные изделия к вашему
                    визиту.
                  </p>
                </div>

                <div className="contacts__field">
                  <label htmlFor="contact-name" className="contacts__field-label">
                    Ваше имя
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Анна"
                    className="contacts__input"
                  />
                </div>

                <div className="contacts__field">
                  <label htmlFor="contact-phone" className="contacts__field-label">
                    Телефон
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+7 (___) ___-__-__"
                    className="contacts__input"
                  />
                </div>

                <div className="contacts__field">
                  <label htmlFor="contact-message" className="contacts__field-label">
                    Интересующее изделие или комментарий
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Например: Колье с бабочкой или Серьги-протяжки"
                    className="contacts__input contacts__textarea"
                  />
                </div>

                <button type="submit" className="btn btn--primary-light contacts__submit">
                  Отправить запрос
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer Baseline */}
        <footer className="contacts__footer">
          <div className="brand-rule brand-rule--light" />
          <div className="contacts__footer-inner">
            <a href="#hero" className="contacts__footer-brand" aria-label="VINOW JEWELRY">
              <VinowLogo layout="horizontal" tone="ivory" className="contacts__footer-logo" />
            </a>

            <div className="contacts__footer-copy">
              <span>© {new Date().getFullYear()} {BOUTIQUE_INFO.brandName}</span>
              <span className="contacts__footer-dot">·</span>
              <span>Серебро 925° пробы</span>
              <span className="contacts__footer-dot">·</span>
              <span>{BOUTIQUE_INFO.established}</span>
            </div>

            <button
              type="button"
              className="contacts__top-btn"
              onClick={scrollToTop}
              aria-label="Вернуться к началу страницы"
            >
              <span>Наверх</span>
              <ArrowUp size={14} strokeWidth={1.4} />
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
}
