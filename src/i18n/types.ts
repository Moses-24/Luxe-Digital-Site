export type SupportedLocale =
  | 'en'
  | 'es'
  | 'fr'
  | 'pt'
  | 'de'
  | 'it'
  | 'nl'
  | 'ar'
  | 'zh'
  | 'ja'
  | 'ko'
  | 'hi';

export interface LocaleOption {
  code: SupportedLocale;
  nativeName: string;
  englishName: string;
  dir: 'ltr' | 'rtl';
  bcp47: string;
}

export interface TranslationContent {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    about: string;
    services: string;
    contact: string;
    bookCallShort: string;
    bookCallFull: string;
    skipToContent: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
  };
  hero: {
    kicker: string;
    headline: string;
    headlineHighlight?: string;
    subheadline: string;
    secondaryCta: string;
    platformsLabel: string;
    statAuthorsLabel: string;
    statAuthorsDetail: string;
    statSalesLabel: string;
    statSalesDetail: string;
    statExpLabel: string;
    statExpDetail: string;
  };
  trustBar: {
    eyebrow: string;
    heading: string;
  };
  services: {
    eyebrow: string;
    heading: string;
    subheading: string;
    pageEyebrow: string;
    pageHeading: string;
    pageSubheading: string;
    items: {
      title: string;
      description: string;
      deliverables: [string, string, string];
    }[];
  };
  howItWorks: {
    eyebrow: string;
    heading: string;
    cta: string;
    phaseLabel: string;
    ofFour: string;
    steps: {
      title: string;
      description: string;
    }[];
  };
  results: {
    eyebrow: string;
    heading: string;
    subheading: string;
    barTitle: string;
    scrollHint: string;
    openFullView: string;
    dashboardTabPrefix: string;
    screenshotCounterPrefix: string;
    ofWord: string;
    items: {
      title: string;
      caption: string;
    }[];
  };
  team: {
    eyebrow: string;
    heading: string;
    subheading: string;
    members: {
      role: string;
      bio: string;
    }[];
  };
  testimonials: {
    eyebrow: string;
    heading: string;
    note: string;
    items: {
      label: string;
      quote: string;
      author: string;
      bookNote: string;
    }[];
  };
  faq: {
    eyebrow: string;
    heading: string;
    items: {
      question: string;
      answer: string;
    }[];
  };
  finalCta: {
    eyebrow: string;
    heading: string;
    description: string;
  };
  aboutPage: {
    eyebrow: string;
    headline: string;
    headlineHighlight?: string;
    intro: string;
    exploreServices: string;
    yearsEyebrow: string;
    yearsValue: string;
    yearsTitle: string;
    yearsSummary: string;
    yearsFooterNote: string;
    journeyEyebrow: string;
    journeyHeading: string;
    journeySubheading: string;
    journeySteps: {
      year: string;
      title: string;
      description: string;
    }[];
    whatWeDoEyebrow: string;
    whatWeDoHeading: string;
    whatWeDoIntro: string;
    whatWeDoItems: {
      title: string;
      description: string;
    }[];
    whoForEyebrow: string;
    whoForHeading: string;
    whoForIntro: string;
    whoForItems: {
      title: string;
      description: string;
    }[];
    goalsEyebrow: string;
    goalsHeading: string;
    goalsSubheading: string;
    leadershipQuote: string;
    leadershipByline: string;
    pillars: {
      title: string;
      description: string;
    }[];
  };
  contact: {
    pageEyebrow: string;
    pageHeading: string;
    pageSubheading: string;
    pageBookingCta: string;
    eyebrow: string;
    heading: string;
    description: string;
    emailLabel: string;
    phoneLabel: string;
    whatsappLabel: string;
    socialsLabel: string;
    locationNote: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      bookTitleLabel: string;
      bookTitlePlaceholder: string;
      genreLabel: string;
      genrePlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitButton: string;
      successTitlePrefix: string;
      successTitleSuffix: string;
      successBodyPrefix: string;
      successBodyMiddle: string;
      sendAnother: string;
      errors: {
        name: string;
        emailRequired: string;
        emailInvalid: string;
        bookTitle: string;
        genre: string;
        message: string;
      };
    };
  };
  booking: {
    eyebrow: string;
    heading: string;
    subheading: string;
    overviewLabel: string;
    sessionDuration: string;
    bullets: [string, string, string];
    preferMessage: string;
    goToContact: string;
    step1Label: string;
    step2Label: string;
    step3Label: string;
    topics: [string, string, string];
    nameLabel: string;
    emailLabel: string;
    bookTitleLabel: string;
    genreLabel: string;
    stageLabel: string;
    stages: [string, string, string, string];
    notesLabel: string;
    notesPlaceholder: string;
    confirmButton: string;
    confirmedTitlePrefix: string;
    confirmedBodyPrefix: string;
    confirmedBodyMiddle: string;
    confirmedBodySuffix: string;
    focusLabel: string;
    genreStageLabel: string;
    modifyButton: string;
    backHomeButton: string;
    errors: {
      date: string;
      time: string;
      name: string;
      emailRequired: string;
      emailInvalid: string;
      bookTitle: string;
      genre: string;
    };
  };
  footer: {
    tagline: string;
    bookingLink: string;
    copyrightSuffix: string;
    regionLabel: string;
  };
  whatsapp: {
    ariaLabel: string;
    buttonLabel: string;
    prefillMessage: string;
  };
}
