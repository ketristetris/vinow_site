import { ReactNode, createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

export type Language = 'ru' | 'en';

const STORAGE_KEY = 'rb-site-lang';

const RUSSIAN_TIMEZONES = new Set([
  'Europe/Moscow',
  'Europe/Kaliningrad',
  'Europe/Samara',
  'Europe/Saratov',
  'Europe/Astrakhan',
  'Europe/Ulyanovsk',
  'Europe/Volgograd',
  'Europe/Kirov',
  'Asia/Yekaterinburg',
  'Asia/Omsk',
  'Asia/Novosibirsk',
  'Asia/Barnaul',
  'Asia/Tomsk',
  'Asia/Novokuznetsk',
  'Asia/Krasnoyarsk',
  'Asia/Irkutsk',
  'Asia/Chita',
  'Asia/Yakutsk',
  'Asia/Khandyga',
  'Asia/Vladivostok',
  'Asia/Ust-Nera',
  'Asia/Magadan',
  'Asia/Sakhalin',
  'Asia/Srednekolymsk',
  'Asia/Kamchatka',
  'Asia/Anadyr',
  'W-SU',
]);

function readQueryLanguage(): Language | null {
  try {
    const param = new URLSearchParams(window.location.search).get('lang')?.toLowerCase();
    if (param === 'ru' || param === 'en') return param;
  } catch {
    // ignore URL errors
  }
  return null;
}

function readStoredLanguage(): Language | null {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'ru' || stored === 'en') return stored;
  } catch {
    // ignore storage errors
  }
  return null;
}

/**
 * Synchronous initial detection for instant first paint:
 * - Russia IANA timezone or Russian/RU OS locale -> 'ru'
 * - Everywhere else in the world -> 'en'
 */
function detectInitialLanguageSync(): { lang: Language; isExplicit: boolean } {
  const fromQuery = readQueryLanguage();
  if (fromQuery) return { lang: fromQuery, isExplicit: true };

  const fromStorage = readStoredLanguage();
  if (fromStorage) return { lang: fromStorage, isExplicit: true };

  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz && RUSSIAN_TIMEZONES.has(tz)) {
      return { lang: 'ru', isExplicit: false };
    }
  } catch {
    // ignore Intl errors
  }

  try {
    const langs =
      navigator.languages && navigator.languages.length > 0
        ? navigator.languages
        : [navigator.language];
    for (const raw of langs) {
      if (!raw) continue;
      const lower = raw.toLowerCase();
      if (lower === 'ru' || lower.startsWith('ru-') || lower.endsWith('-ru')) {
        return { lang: 'ru', isExplicit: false };
      }
    }
  } catch {
    // ignore navigator errors
  }

  return { lang: 'en', isExplicit: false };
}

export interface Translations {
  docTitle: string;
  brand: {
    homeAria: string;
    preloaderAria: string;
    tagline: string;
  };
  nav: {
    aria: string;
    mobileAria: string;
    hero: string;
    catalog: string;
    map: string;
    contacts: string;
    about: string;
    savedAria: (count: number) => string;
    savedTitle: string;
    openMenu: string;
    closeMenu: string;
    langSwitcherAria: string;
  };
  hero: {
    aria: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  catalog: {
    aria: string;
    filtersBtn: string;
    filtersDialogAria: string;
    filtersTitle: string;
    closeFiltersAria: string;
    applyBtn: string;
    brand: string;
    collections: string;
    category: string;
    categories: Record<string, string>;
    stone: string;
    stoneFilters: Record<string, string>;
    stones: Record<string, string>;
    metal: string;
    metalFilters: Record<string, string>;
    assay: string;
    assayFilters: Record<string, string>;
    sort: string;
    sortLabels: {
      popular: string;
      'name-asc': string;
      article: string;
    };
    reset: string;
    foundLabel: string;
    emptyTitle: string;
    resetFilters: string;
    inStock: string;
    preorder: string;
    articleShort: string;
    openCardAria: (name: string) => string;
    itemDetailsAria: (name: string) => string;
    itemOnModelAlt: (name: string) => string;
    saveAddAria: string;
    saveRemoveAria: string;
    saveAddTitle: string;
    saveAddedTitle: string;
    conciergeTitle: string;
    conciergeText: string;
    conciergeCta: string;
    loadMore: string;
  };
  modal: {
    closeAria: string;
    prevAria: string;
    nextAria: string;
    viewToggleAria: string;
    viewPiece: string;
    viewModel: string;
    viewVideo: string;
    specStones: string;
    specMetal: string;
    specDetails: string;
    inquireCta: string;
    saved: string;
    save: string;
    fittingNote: (salon: string, complex: string, address: string) => string;
  };
  productPage: {
    backToCatalog: string;
    descriptionTitle: string;
    addToFavorites: string;
    shareAria: string;
    linkCopied: string;
    collectionLabel: (name: string) => string;
    modelArticle: string;
    contactUsCta: string;
    gemSpecsTitle: string;
    specCarat: string;
    specQty: string;
    specCut: string;
    specColor: string;
    specClarity: string;
    extraSpecsTitle: string;
    specWeight: string;
    specSize: string;
    collectionStoryTitle: string;
    completeLookTitle: string;
    serviceBarAria: string;
    serviceConsultation: string;
    serviceDelivery: string;
    serviceBoutique: string;
    deliveryInquiry: (name: string, article: string) => string;
  };
  saved: {
    dialogAria: string;
    title: (count: number) => string;
    closeAria: string;
    emptyTitle: string;
    emptyText: string;
    removeAria: (name: string) => string;
    bookCta: string;
  };
  map: {
    title: string;
    lead: (salon: string, complex: string) => string;
    packagingNote: (brand: string) => string;
    parkingTitle: string;
    coordsLabel: string;
    routeCta: string;
    copied: string;
    copyAddress: string;
    yandexBtn: string;
    openYandex: string;
    pillText: string;
    canvasAria: string;
    controlsAria: string;
    zoomIn: string;
    zoomOut: string;
    recenter: string;
    recenterAria: string;
    pinEyebrow: string;
    pinCta: string;
    pinTitleAttr: string;
    metroLabel: string;
  };
  contacts: {
    title: string;
    phoneAndEmail: string;
    salonAddress: string;
    openOnYandex: string;
    hoursLabel: string;
    messengersLabel: string;
    maxName: string;
    quote: (slogan: string) => string;
    successTitle: string;
    successTextBefore: (name: string, brand: string) => string;
    successNotePrefix: string;
    sendAnother: string;
    formTitle: string;
    formSub: string;
    fieldName: string;
    placeholderName: string;
    fieldPhone: string;
    fieldMessage: string;
    placeholderMessage: string;
    submitCta: string;
    consentBefore: string;
    consentLinkConsent: string;
    consentBetween: string;
    consentLinkPrivacy: string;
    footerCraft: string;
    backToTop: string;
    backToTopAria: string;
    legalAria: string;
    legalDocs: readonly { label: string; href: string }[];
  };
  inquiries: {
    singleItem: (name: string, article: string) => string;
    selection: (summary: string) => string;
    boutique: string;
  };
}

const DICTIONARY: Record<Language, Translations> = {
  ru: {
    docTitle: 'ВИКТОРИЯ БРАВО — Уникальные ювелирные украшения ручной работы',
    brand: {
      homeAria: 'ВИКТОРИЯ БРАВО — на главную',
      preloaderAria: 'Загрузка ВИКТОРИЯ БРАВО',
      tagline: 'Уникальные ювелирные украшения ручной работы',
    },
    nav: {
      aria: 'Основная навигация',
      mobileAria: 'Мобильная навигация',
      hero: 'Главная',
      catalog: 'Каталог',
      map: 'Карта',
      contacts: 'Контакты',
      about: 'О нас',
      savedAria: (count) => `Избранные украшения (${count})`,
      savedTitle: 'Избранное',
      openMenu: 'Открыть меню',
      closeMenu: 'Закрыть меню',
      langSwitcherAria: 'Выбор языка сайта',
    },
    hero: {
      aria: 'ROBERTO BRAVO — Главный экран',
      subtitle:
        'Официальный ювелирный салон ROBERTO BRAVO\nТЦ "КАПИТОЛИЙ", 1 этаж\nг. Москва, проспект Вернадского, 6',
      ctaPrimary: 'Смотреть коллекцию',
      ctaSecondary: 'Записаться на примерку',
    },
    catalog: {
      aria: 'Каталог украшений',
      filtersBtn: 'Фильтры',
      filtersDialogAria: 'Фильтры каталога',
      filtersTitle: 'Фильтры',
      closeFiltersAria: 'Закрыть фильтры',
      applyBtn: 'Применить',
      brand: 'Бренд',
      collections: 'Коллекции',
      category: 'Категория',
      categories: {
        rings: 'Кольца',
        earrings: 'Серьги',
        necklaces: 'Колье',
        bracelets: 'Браслеты',
      },
      stone: 'Камень',
      stoneFilters: {
        diamond: 'Бриллиант',
        'blue-diamond': 'Голубой бриллиант',
        none: 'Без вставок',
      },
      stones: {
        'Голубые бриллианты': 'Голубые бриллианты',
        'Голубые и белые бриллианты': 'Голубые и белые бриллианты',
        'Белые бриллианты': 'Белые бриллианты',
      },
      metal: 'Металл',
      metalFilters: {
        'white-gold': 'Белое золото',
        'rose-gold': 'Розовое золото',
        'yellow-gold': 'Жёлтое золото',
        silver: 'Серебро',
      },
      assay: 'Проба',
      assayFilters: {
        'gold-585': 'Золото 585',
        'gold-750': 'Золото 750',
        'silver-925': 'Серебро 925',
      },
      sort: 'Упорядочить',
      sortLabels: {
        popular: 'Популярные',
        'name-asc': 'По названию (А–Я)',
        article: 'По артикулу',
      },
      reset: 'Сбросить',
      foundLabel: 'Подобрано товаров',
      emptyTitle: 'По выбранным параметрам изделий не найдено',
      resetFilters: 'Сбросить фильтры',
      inStock: 'В наличии',
      preorder: 'На заказ',
      articleShort: 'Арт.',
      openCardAria: (name) => `${name} — открыть карточку изделия`,
      itemDetailsAria: (name) => `${name} — подробнее`,
      itemOnModelAlt: (name) => `${name} на модели`,
      saveAddAria: 'Сохранить в избранное',
      saveRemoveAria: 'Убрать из избранного',
      saveAddTitle: 'В избранное',
      saveAddedTitle: 'В избранном',
      conciergeTitle: 'Примерка коллекции в салоне ROBERTO BRAVO',
      conciergeText:
        'Подготовим выбранные украшения и фирменную подарочную упаковку к вашему визиту в ТЦ «Капитолий».',
      conciergeCta: 'Записаться',
      loadMore: 'Показать ещё',
    },
    modal: {
      closeAria: 'Закрыть окно',
      prevAria: 'Предыдущее украшение',
      nextAria: 'Следующее украшение',
      viewToggleAria: 'Ракурс изделия',
      viewPiece: 'Изделие',
      viewModel: 'На модели',
      viewVideo: 'Видео',
      specStones: 'Вставки',
      specMetal: 'Металл',
      specDetails: 'Детали',
      inquireCta: 'Уточнить наличие',
      saved: 'В избранном',
      save: 'Сохранить',
      fittingNote: (salon, complex, address) =>
        `Примерка доступна ежедневно: ${salon}, ${complex}, ${address}.`,
    },
    productPage: {
      backToCatalog: 'Вернуться в каталог',
      descriptionTitle: 'Описание изделия',
      addToFavorites: 'Добавить в избранное',
      shareAria: 'Скопировать ссылку на изделие',
      linkCopied: 'Ссылка скопирована',
      collectionLabel: (name) => `Коллекция ${name}`,
      modelArticle: 'Модель (артикул)',
      contactUsCta: 'Связаться с нами',
      gemSpecsTitle: 'Характеристики камней',
      specCarat: 'Вес, карат',
      specQty: 'Количество',
      specCut: 'Огранка',
      specColor: 'Цвет',
      specClarity: 'Чистота',
      extraSpecsTitle: 'Дополнительные характеристики',
      specWeight: 'Вес',
      specSize: 'Размер',
      collectionStoryTitle: 'Описание коллекции',
      completeLookTitle: 'Дополните образ',
      serviceBarAria: 'Сервисы бутика',
      serviceConsultation: 'Персональная консультация',
      serviceDelivery: 'Бережная доставка',
      serviceBoutique: 'Посетить бутик',
      deliveryInquiry: (name, article) =>
        `Интересует бережная доставка изделия: ${name} (Арт. ${article})`,
    },
    saved: {
      dialogAria: 'Избранные изделия',
      title: (count) => `Избранное (${count})`,
      closeAria: 'Закрыть избранное',
      emptyTitle: 'Вы пока не добавили украшения в избранное.',
      emptyText: 'Отмечайте понравившиеся изделия, чтобы подготовить подборку к примерке в салоне.',
      removeAria: (name) => `Удалить ${name}`,
      bookCta: 'Записаться на примерку',
    },
    map: {
      title: 'Ждём вас в салоне',
      lead: (salon, complex) =>
        `${salon} в ${complex} — приходите примерить коллекцию лично и подобрать идеальный подарок.`,
      packagingNote: (brand) => `Примерка и фирменная упаковка ${brand}`,
      parkingTitle: 'Удобный подъезд и парковка ТЦ',
      coordsLabel: 'Координаты',
      routeCta: 'Маршрут в Яндекс Картах',
      copied: 'Скопировано',
      copyAddress: 'Скопировать адрес',
      yandexBtn: 'Яндекс Карты',
      openYandex: 'Открыть в Яндекс Картах',
      pillText: 'ROBERTO BRAVO · просп. Вернадского, 6',
      canvasAria: 'Интерактивная карта проезда к Ювелирному салону ROBERTO BRAVO в ТЦ Капитолий',
      controlsAria: 'Управление масштабом карты',
      zoomIn: 'Приблизить',
      zoomOut: 'Отдалить',
      recenter: 'К салону',
      recenterAria: 'Вернуться к салону ROBERTO BRAVO',
      pinEyebrow: 'ТЦ «КАПИТОЛИЙ» · 1 ЭТАЖ',
      pinCta: 'Открыть в Яндекс Картах ↗',
      pinTitleAttr: 'Открыть ROBERTO BRAVO в Яндекс Картах',
      metroLabel: 'Университет',
    },
    contacts: {
      title: 'Свяжитесь с нами',
      phoneAndEmail: 'Телефон и почта',
      salonAddress: 'Адрес салона',
      openOnYandex: 'Roberto Bravo на Яндекс Картах',
      hoursLabel: 'Часы работы',
      messengersLabel: 'Мессенджеры',
      maxName: 'Макс',
      quote: (slogan) =>
        `«${slogan}» — поможем подобрать размер, проверим наличие украшения или подготовим подарочный комплект к вашему визиту.`,
      successTitle: 'Запрос отправлен',
      successTextBefore: (name, brand) =>
        `Благодарим, ${name}. Консультант ${brand} свяжется с вами в ближайшее время по номеру `,
      successNotePrefix: 'Ваш запрос: ',
      sendAnother: 'Отправить ещё один запрос',
      formTitle: 'Примерка и наличие',
      formSub:
        'Оставьте контакты — мы перезвоним и подготовим выбранные изделия к вашему визиту.',
      fieldName: 'Ваше имя',
      placeholderName: 'Анна',
      fieldPhone: 'Телефон',
      fieldMessage: 'Интересующее изделие или комментарий',
      placeholderMessage: 'Например: Серьги Salsa или Колье «Бабочка»',
      submitCta: 'Отправить запрос',
      consentBefore: 'Я даю ',
      consentLinkConsent: 'согласие на обработку персональных данных',
      consentBetween: ' и ознакомлен(а) с ',
      consentLinkPrivacy: 'Политикой конфиденциальности',
      footerCraft: 'Золото и бриллианты',
      backToTop: 'Наверх',
      backToTopAria: 'Вернуться к началу страницы',
      legalAria: 'Правовые документы',
      legalDocs: [
        { label: 'Политика конфиденциальности', href: './legal/privacy.html' },
        { label: 'Согласие на обработку персональных данных', href: './legal/consent.html' },
        { label: 'Пользовательское соглашение', href: './legal/terms.html' },
      ],
    },
    inquiries: {
      singleItem: (name, article) => `${name} (Арт. ${article})`,
      selection: (summary) => `Примерка подборки: ${summary}`,
      boutique: 'Индивидуальная примерка коллекции ROBERTO BRAVO в салоне',
    },
  },
  en: {
    docTitle: 'VIKTORIA BRAVO — Unique Handcrafted Fine Jewelry',
    brand: {
      homeAria: 'VIKTORIA BRAVO — back to top',
      preloaderAria: 'Loading VIKTORIA BRAVO',
      tagline: 'Unique Handcrafted Fine Jewelry',
    },
    nav: {
      aria: 'Primary navigation',
      mobileAria: 'Mobile navigation',
      hero: 'Home',
      catalog: 'Catalog',
      map: 'Map',
      contacts: 'Contacts',
      about: 'About Us',
      savedAria: (count) => `Saved jewelry (${count})`,
      savedTitle: 'Saved',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      langSwitcherAria: 'Language selector',
    },
    hero: {
      aria: 'ROBERTO BRAVO — Main Showcase',
      subtitle:
        'Official ROBERTO BRAVO Jewelry Boutique\nKapitoliy Mall, Floor 1\n6 Vernadskogo Ave, Moscow',
      ctaPrimary: 'Explore Collection',
      ctaSecondary: 'Book a Viewing',
    },
    catalog: {
      aria: 'Fine jewelry catalog',
      filtersBtn: 'Filters',
      filtersDialogAria: 'Catalog filters',
      filtersTitle: 'Filters',
      closeFiltersAria: 'Close filters',
      applyBtn: 'Apply',
      brand: 'Brand',
      collections: 'Collections',
      category: 'Category',
      categories: {
        rings: 'Rings',
        earrings: 'Earrings',
        necklaces: 'Necklaces',
        bracelets: 'Bracelets',
      },
      stone: 'Gemstone',
      stoneFilters: {
        diamond: 'Diamond',
        'blue-diamond': 'Blue Diamond',
        none: 'No Stones',
      },
      stones: {
        'Голубые бриллианты': 'Blue Diamonds',
        'Голубые и белые бриллианты': 'Blue & White Diamonds',
        'Белые бриллианты': 'White Diamonds',
      },
      metal: 'Metal',
      metalFilters: {
        'white-gold': 'White Gold',
        'rose-gold': 'Rose Gold',
        'yellow-gold': 'Yellow Gold',
        silver: 'Silver',
      },
      assay: 'Hallmark',
      assayFilters: {
        'gold-585': '14k Gold (585)',
        'gold-750': '18k Gold (750)',
        'silver-925': '925 Silver',
      },
      sort: 'Sort by',
      sortLabels: {
        popular: 'Featured',
        'name-asc': 'Name (A–Z)',
        article: 'Article',
      },
      reset: 'Reset',
      foundLabel: 'Pieces found',
      emptyTitle: 'No pieces match the selected filters',
      resetFilters: 'Reset filters',
      inStock: 'In stock',
      preorder: 'Made to order',
      articleShort: 'Art.',
      openCardAria: (name) => `${name} — open product details`,
      itemDetailsAria: (name) => `${name} — view details`,
      itemOnModelAlt: (name) => `${name} on model`,
      saveAddAria: 'Save to favorites',
      saveRemoveAria: 'Remove from favorites',
      saveAddTitle: 'Save',
      saveAddedTitle: 'Saved',
      conciergeTitle: 'Private Viewing at ROBERTO BRAVO Boutique',
      conciergeText:
        'We will prepare your selected pieces and signature gift packaging ahead of your visit to Kapitoliy Mall.',
      conciergeCta: 'Book a Visit',
      loadMore: 'Show more',
    },
    modal: {
      closeAria: 'Close window',
      prevAria: 'Previous piece',
      nextAria: 'Next piece',
      viewToggleAria: 'Jewelry view angle',
      viewPiece: 'Piece',
      viewModel: 'On Model',
      viewVideo: 'Video',
      specStones: 'Gemstones',
      specMetal: 'Metal',
      specDetails: 'Craftsmanship',
      inquireCta: 'Inquire Availability',
      saved: 'Saved',
      save: 'Save',
      fittingNote: (salon, complex, address) =>
        `Private viewings available daily: ${salon}, ${complex}, ${address}.`,
    },
    productPage: {
      backToCatalog: 'Back to Catalog',
      descriptionTitle: 'About This Piece',
      addToFavorites: 'Add to Favorites',
      shareAria: 'Copy link to this piece',
      linkCopied: 'Link copied',
      collectionLabel: (name) => `${name} Collection`,
      modelArticle: 'Model (Article)',
      contactUsCta: 'Contact Us',
      gemSpecsTitle: 'Gemstone Specifications',
      specCarat: 'Weight, ct',
      specQty: 'Quantity',
      specCut: 'Cut',
      specColor: 'Color',
      specClarity: 'Clarity',
      extraSpecsTitle: 'Additional Specifications',
      specWeight: 'Weight',
      specSize: 'Size',
      collectionStoryTitle: 'About the Collection',
      completeLookTitle: 'Complete the Look',
      serviceBarAria: 'Boutique Services',
      serviceConsultation: 'Personal Consultation',
      serviceDelivery: 'Careful Delivery',
      serviceBoutique: 'Visit Boutique',
      deliveryInquiry: (name, article) =>
        `Interested in careful delivery for: ${name} (Art. ${article})`,
    },
    saved: {
      dialogAria: 'Saved jewelry selection',
      title: (count) => `Saved (${count})`,
      closeAria: 'Close saved list',
      emptyTitle: 'You have not saved any pieces yet.',
      emptyText: 'Save your favorite pieces to prepare a curated selection for a boutique viewing.',
      removeAria: (name) => `Remove ${name}`,
      bookCta: 'Book a Private Viewing',
    },
    map: {
      title: 'Visit Our Boutique',
      lead: (salon, complex) =>
        `${salon} at ${complex} — experience the collection in person and discover your signature piece.`,
      packagingNote: (brand) => `Private viewing & signature ${brand} packaging`,
      parkingTitle: 'Convenient Access & Mall Parking',
      coordsLabel: 'Coordinates',
      routeCta: 'Directions in Yandex Maps',
      copied: 'Copied',
      copyAddress: 'Copy Address',
      yandexBtn: 'Yandex Maps',
      openYandex: 'Open in Yandex Maps',
      pillText: 'ROBERTO BRAVO · 6 Vernadskogo Ave',
      canvasAria: 'Interactive map to ROBERTO BRAVO Jewelry Boutique at Kapitoliy Mall',
      controlsAria: 'Map zoom controls',
      zoomIn: 'Zoom in',
      zoomOut: 'Zoom out',
      recenter: 'Center on boutique',
      recenterAria: 'Recenter map on ROBERTO BRAVO boutique',
      pinEyebrow: 'KAPITOLIY MALL · FLOOR 1',
      pinCta: 'Open in Yandex Maps ↗',
      pinTitleAttr: 'Open ROBERTO BRAVO in Yandex Maps',
      metroLabel: 'Universitet',
    },
    contacts: {
      title: 'Get in Touch',
      phoneAndEmail: 'Phone & Email',
      salonAddress: 'Boutique Address',
      openOnYandex: 'Roberto Bravo on Yandex Maps',
      hoursLabel: 'Opening Hours',
      messengersLabel: 'Messengers',
      maxName: 'MAX',
      quote: (slogan) =>
        `“${slogan}” — we will assist with sizing, confirm availability, or prepare a bespoke gift presentation for your visit.`,
      successTitle: 'Inquiry Sent',
      successTextBefore: (name, brand) =>
        `Thank you, ${name}. A ${brand} specialist will contact you shortly at `,
      successNotePrefix: 'Your inquiry: ',
      sendAnother: 'Send Another Inquiry',
      formTitle: 'Viewing & Availability',
      formSub:
        'Leave your contact details — we will reach out and prepare your chosen pieces for your visit.',
      fieldName: 'Your Name',
      placeholderName: 'Anna',
      fieldPhone: 'Phone',
      fieldMessage: 'Piece of Interest or Note',
      placeholderMessage: 'E.g. Salsa Earrings or Butterfly Necklace',
      submitCta: 'Send Inquiry',
      consentBefore: 'I agree to the ',
      consentLinkConsent: 'Personal Data Processing Consent',
      consentBetween: ' and have read the ',
      consentLinkPrivacy: 'Privacy Policy',
      footerCraft: 'Gold & Diamonds',
      backToTop: 'Back to top',
      backToTopAria: 'Scroll back to top',
      legalAria: 'Legal documents',
      legalDocs: [
        { label: 'Privacy Policy', href: './legal/privacy.html' },
        { label: 'Personal Data Processing Consent', href: './legal/consent.html' },
        { label: 'Terms of Use', href: './legal/terms.html' },
      ],
    },
    inquiries: {
      singleItem: (name, article) => `${name} (Art. ${article})`,
      selection: (summary) => `Private viewing selection: ${summary}`,
      boutique: 'Private viewing of the ROBERTO BRAVO collection at the boutique',
    },
  },
};

interface LanguageContextValue {
  lang: Language;
  setLang: (next: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const initialRef = useRef<{ lang: Language; isExplicit: boolean } | null>(null);
  if (!initialRef.current) {
    initialRef.current = detectInitialLanguageSync();
  }

  const [lang, setLangState] = useState<Language>(initialRef.current.lang);
  const userOverrodeRef = useRef<boolean>(initialRef.current.isExplicit);

  const setLang = useCallback((next: Language) => {
    userOverrodeRef.current = true;
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  }, []);

  // Optional non-blocking GeoIP check (Russia -> 'ru', anywhere else -> 'en')
  // Only applies if the visitor has not explicitly selected a language yet.
  useEffect(() => {
    if (userOverrodeRef.current) return;

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 2400);

    fetch('https://api.country.is/', { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { country?: string } | null) => {
        if (!data || typeof data.country !== 'string' || userOverrodeRef.current) return;
        const detected: Language = data.country.toUpperCase() === 'RU' ? 'ru' : 'en';
        setLangState(detected);
      })
      .catch(() => {
        // Silently keep timezone/OS locale detection when offline or blocked
      })
      .finally(() => {
        window.clearTimeout(timeoutId);
      });

    return () => {
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = DICTIONARY[lang].docTitle;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: DICTIONARY[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
