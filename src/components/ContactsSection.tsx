import { FormEvent, useEffect, useState } from 'react';
import { ArrowUp, ArrowUpRight, CheckCircle2, Mail, MapPin, MessageCircle, Send } from 'lucide-react';
import { BOUTIQUE_INFO } from '../data/products';
import { useLanguage } from '../i18n/LanguageContext';
import { AmbientBackdrop } from './AmbientBackdrop';
import { RobertoBravoLogo } from './BrandMarks';
import './ContactsSection.css';

interface ContactsSectionProps {
  prefilledInquiry: string;
  onClearInquiry: () => void;
  onLogoClick?: () => void;
}

export function ContactsSection({
  prefilledInquiry,
  onClearInquiry,
  onLogoClick,
}: ContactsSectionProps) {
  const { lang, t } = useLanguage();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const salonName = lang === 'ru' ? BOUTIQUE_INFO.salonName : BOUTIQUE_INFO.salonNameEn;
  const complex = lang === 'ru' ? BOUTIQUE_INFO.complex : BOUTIQUE_INFO.complexEn;
  const addressFull = lang === 'ru' ? BOUTIQUE_INFO.addressFull : BOUTIQUE_INFO.addressFullEn;
  const metroPrimary = lang === 'ru' ? BOUTIQUE_INFO.metroPrimary : BOUTIQUE_INFO.metroPrimaryEn;
  const hours = lang === 'ru' ? BOUTIQUE_INFO.hours : BOUTIQUE_INFO.hoursEn;
  const slogan = lang === 'ru' ? BOUTIQUE_INFO.slogan : BOUTIQUE_INFO.sloganEn;

  useEffect(() => {
    if (prefilledInquiry) {
      setMessage(prefilledInquiry);
      setSubmitted(false);
    }
  }, [prefilledInquiry]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !consentAccepted) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setName('');
    setPhone('');
    setMessage('');
    setConsentAccepted(false);
    onClearInquiry();
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="contacts" className="contacts">
      <AmbientBackdrop />

      <div className="container contacts__container">
        <header className="contacts__header reveal">
          <h2 className="section-title">{t.contacts.title}</h2>
        </header>

        <div className="brand-rule contacts__rule" />

        <div className="contacts__band">
          <div className="contacts__band-inner">
            <div className="contacts__grid reveal">
              {/* Left Column: Direct Contacts */}
              <div className="contacts__info">
                <div className="contacts__phone-block">
                  <span className="contacts__label">{t.contacts.phoneAndEmail}</span>
                  <a href={BOUTIQUE_INFO.phoneHref} className="contacts__phone">
                    {BOUTIQUE_INFO.phoneDisplay}
                  </a>
                  <a href={BOUTIQUE_INFO.emailHref} className="contacts__email">
                    <Mail size={15} strokeWidth={1.5} />
                    <span>{BOUTIQUE_INFO.email}</span>
                  </a>
                </div>

                <div className="contacts__details">
                  <div className="contacts__detail-row">
                    <span className="contacts__label">{t.contacts.salonAddress}</span>
                    <p className="contacts__value">{salonName}</p>
                    <p className="contacts__value contacts__value--sub">{complex}</p>
                    <span className="contacts__sub">
                      {addressFull} · {metroPrimary}
                    </span>
                    <a
                      href={BOUTIQUE_INFO.yandexMapsOpenUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contacts__map-link"
                    >
                      <MapPin size={14} strokeWidth={1.5} />
                      <span>{t.contacts.openOnYandex}</span>
                      <ArrowUpRight size={13} strokeWidth={1.5} />
                    </a>
                  </div>

                  <div className="contacts__detail-row">
                    <span className="contacts__label">{t.contacts.hoursLabel}</span>
                    <p className="contacts__value">{hours}</p>
                  </div>

                  <div className="contacts__detail-row">
                    <span className="contacts__label">{t.contacts.messengersLabel}</span>
                    <div className="contacts__messengers">
                      <a
                        href={BOUTIQUE_INFO.telegramHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--outline contacts__messenger-link"
                      >
                        <Send size={14} strokeWidth={1.5} />
                        <span>Telegram</span>
                        <ArrowUpRight size={13} strokeWidth={1.5} />
                      </a>
                      <a
                        href={BOUTIQUE_INFO.maxHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--outline contacts__messenger-link"
                      >
                        <MessageCircle size={14} strokeWidth={1.5} />
                        <span>{t.contacts.maxName}</span>
                        <ArrowUpRight size={13} strokeWidth={1.5} />
                      </a>
                    </div>
                  </div>
                </div>

                <p className="contacts__quote">{t.contacts.quote(slogan)}</p>
              </div>

              {/* Right Column: Concierge Form Card (surface elevation, zero sharp outline) */}
              <div className="contacts__form-card">
                {submitted ? (
                  <div className="contacts__success">
                    <CheckCircle2 size={34} strokeWidth={1.4} className="contacts__success-icon" />
                    <h3 className="contacts__success-title">{t.contacts.successTitle}</h3>
                    <p className="contacts__success-text">
                      {t.contacts.successTextBefore(name, BOUTIQUE_INFO.brandName)}
                      <strong>{phone}</strong>.
                    </p>
                    {message && (
                      <p className="contacts__success-note">
                        {t.contacts.successNotePrefix}
                        {message}
                      </p>
                    )}
                    <button type="button" className="btn btn--outline" onClick={handleReset}>
                      {t.contacts.sendAnother}
                    </button>
                  </div>
                ) : (
                  <form className="contacts__form" onSubmit={handleSubmit}>
                    <div className="contacts__form-head">
                      <h3 className="contacts__form-title">{t.contacts.formTitle}</h3>
                      <p className="contacts__form-sub">{t.contacts.formSub}</p>
                    </div>

                    <div className="contacts__field">
                      <label htmlFor="contact-name" className="contacts__field-label">
                        {t.contacts.fieldName}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.contacts.placeholderName}
                        className="contacts__input"
                      />
                    </div>

                    <div className="contacts__field">
                      <label htmlFor="contact-phone" className="contacts__field-label">
                        {t.contacts.fieldPhone}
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
                        {t.contacts.fieldMessage}
                      </label>
                      <textarea
                        id="contact-message"
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={t.contacts.placeholderMessage}
                        className="contacts__input contacts__textarea"
                      />
                    </div>

                    <label className="contacts__consent">
                      <input
                        type="checkbox"
                        required
                        checked={consentAccepted}
                        onChange={(e) => setConsentAccepted(e.target.checked)}
                        className="contacts__consent-checkbox"
                      />
                      <span className="contacts__consent-text">
                        {t.contacts.consentBefore}
                        <a
                          href="./legal/consent.html"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="contacts__consent-link"
                        >
                          {t.contacts.consentLinkConsent}
                        </a>
                        {t.contacts.consentBetween}
                        <a
                          href="./legal/privacy.html"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="contacts__consent-link"
                        >
                          {t.contacts.consentLinkPrivacy}
                        </a>
                      </span>
                    </label>

                    <button type="submit" className="btn btn--primary contacts__submit">
                      {t.contacts.submitCta}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
          <div className="brand-rule" />
        </div>

        {/* Footer — Main Row first, Centered Legal Documents Row underneath */}
        <footer className="contacts__footer">
          <div className="contacts__footer-inner">
            <a
              href="#hero"
              className="contacts__footer-wordmark"
              aria-label={lang === 'ru' ? 'ВИКТОРИЯ БРАВО' : 'VIKTORIA BRAVO'}
              onClick={
                onLogoClick
                  ? (e) => {
                      e.preventDefault();
                      onLogoClick();
                    }
                  : undefined
              }
            >
              <RobertoBravoLogo layout="wordmark" tone="light" className="contacts__footer-logo" />
            </a>

            <div className="contacts__footer-copy">
              <span>© {new Date().getFullYear()} {lang === 'ru' ? 'ВИКТОРИЯ БРАВО' : 'VIKTORIA BRAVO'}</span>
              <span className="contacts__footer-dot">·</span>
              <span>{t.contacts.footerCraft}</span>
              <span className="contacts__footer-dot">·</span>
              <span>{complex}</span>
            </div>

            <button
              type="button"
              className="contacts__top-btn"
              onClick={scrollToTop}
              aria-label={t.contacts.backToTopAria}
            >
              <span>{t.contacts.backToTop}</span>
              <ArrowUp size={15} strokeWidth={1.55} />
            </button>
          </div>

          <div className="contacts__footer-legal" aria-label={t.contacts.legalAria}>
            <ul className="contacts__legal-list">
              {t.contacts.legalDocs.map((doc) => (
                <li key={doc.href}>
                  <a
                    href={doc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contacts__legal-doc"
                  >
                    {doc.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </footer>
      </div>
    </section>
  );
}
