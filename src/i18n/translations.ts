import {siteConfig} from '../config/siteConfig';
import type {LocaleOption, SupportedLocale, TranslationContent} from './types';

export const SUPPORTED_LOCALES: LocaleOption[] = [
  {code: 'en', nativeName: 'English', englishName: 'English', dir: 'ltr', bcp47: 'en-US'},
  {code: 'es', nativeName: 'Español', englishName: 'Spanish', dir: 'ltr', bcp47: 'es-ES'},
  {code: 'fr', nativeName: 'Français', englishName: 'French', dir: 'ltr', bcp47: 'fr-FR'},
  {code: 'pt', nativeName: 'Português', englishName: 'Portuguese', dir: 'ltr', bcp47: 'pt-BR'},
  {code: 'de', nativeName: 'Deutsch', englishName: 'German', dir: 'ltr', bcp47: 'de-DE'},
  {code: 'it', nativeName: 'Italiano', englishName: 'Italian', dir: 'ltr', bcp47: 'it-IT'},
  {code: 'nl', nativeName: 'Nederlands', englishName: 'Dutch', dir: 'ltr', bcp47: 'nl-NL'},
  {code: 'ar', nativeName: 'العربية', englishName: 'Arabic', dir: 'rtl', bcp47: 'ar-SA'},
  {code: 'zh', nativeName: '中文', englishName: 'Chinese', dir: 'ltr', bcp47: 'zh-CN'},
  {code: 'ja', nativeName: '日本語', englishName: 'Japanese', dir: 'ltr', bcp47: 'ja-JP'},
  {code: 'ko', nativeName: '한국어', englishName: 'Korean', dir: 'ltr', bcp47: 'ko-KR'},
  {code: 'hi', nativeName: 'हिन्दी', englishName: 'Hindi', dir: 'ltr', bcp47: 'hi-IN'},
];

export const enTranslations: TranslationContent = {
  meta: {
    title: 'Luxe Digitals: Book Marketing & Publishing Agency for Authors',
    description:
      'Luxe Digitals helps authors promote, market, and sell more books through Amazon KDP setup, Goodreads optimization, and tailored launch campaigns.',
  },
  nav: {
    home: 'Home',
    about: 'About',
    services: 'Services',
    contact: 'Contact',
    bookCallShort: siteConfig.ctas.navLabel,
    bookCallFull: siteConfig.ctas.primaryLabel,
    skipToContent: 'Skip to main content',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    languageLabel: 'Language',
  },
  hero: {
    kicker: siteConfig.hero.kicker,
    headline: siteConfig.hero.headline,
    headlineHighlight: siteConfig.hero.headlineHighlight,
    subheadline: siteConfig.hero.subheadline,
    secondaryCta: siteConfig.ctas.secondaryLabel,
    platformsLabel: siteConfig.hero.platformsLabel,
    statAuthorsLabel: siteConfig.proofStats[0].label,
    statAuthorsDetail: siteConfig.proofStats[0].detail,
    statSalesLabel: siteConfig.proofStats[1].label,
    statSalesDetail: siteConfig.proofStats[1].detail,
    statExpLabel: siteConfig.proofStats[2].label,
    statExpDetail: siteConfig.proofStats[2].detail,
  },
  trustBar: {
    eyebrow: 'Proven Publishing Track Record',
    heading: 'Focused on book sales, not vanity impressions.',
  },
  services: {
    eyebrow: 'Services Built for Authors',
    heading: 'Everything required to position, launch, and sell your book.',
    subheading:
      'From your Amazon KDP and Goodreads foundation to active buyer campaigns, every service is built around measurable sales.',
    pageEyebrow: 'Publishing & Marketing Services',
    pageHeading: 'Complete book promotion, Amazon KDP setup, and Goodreads positioning.',
    pageSubheading:
      'Whether you are launching your first manuscript or scaling a backlist catalog, every service is designed to convert readers into book buyers.',
    items: siteConfig.services.map((s) => ({
      title: s.title,
      description: s.description,
      deliverables: [s.deliverables[0], s.deliverables[1], s.deliverables[2]],
    })),
  },
  howItWorks: {
    eyebrow: 'How It Works',
    heading: 'A straightforward four-step path from manuscript to steady sales.',
    cta: 'Start With Step 01',
    phaseLabel: 'Phase',
    ofFour: 'of 4',
    steps: siteConfig.processSteps.map((p) => ({
      title: p.title,
      description: p.description,
    })),
  },
  results: {
    eyebrow: 'Client Sales Proof',
    heading: 'Amazon sales dashboards that reflect real reader demand.',
    subheading:
      'Scroll through client reporting inside the showcase below, or click any frame to inspect it full screen.',
    barTitle: 'Amazon KDP Sales Reporting',
    scrollHint: 'Scroll horizontally or select a frame',
    openFullView: 'Open full view',
    dashboardTabPrefix: 'Dashboard',
    screenshotCounterPrefix: 'Screenshot',
    ofWord: 'of',
    items: siteConfig.results.map((r) => ({
      title: r.title,
      caption: r.caption,
    })),
  },
  team: {
    eyebrow: 'Meet the Team',
    heading: 'The leadership guiding every book launch.',
    subheading:
      'Direct, attentive strategy backed by 4+ years of hands-on publishing and book marketing experience.',
    members: siteConfig.team.map((m) => ({
      role: m.role,
      bio: m.bioPlaceholder,
    })),
  },
  testimonials: {
    eyebrow: 'Author Stories',
    heading: 'What writers say after launching with us.',
    note: 'Representative sample reviews from fiction, non-fiction, and series authors on Amazon KDP.',
    items: siteConfig.testimonials.map((t) => ({
      label: t.label,
      quote: t.quotePlaceholder,
      author: t.authorPlaceholder,
      bookNote: t.bookNotePlaceholder,
    })),
  },
  faq: {
    eyebrow: 'Frequently Asked Questions',
    heading: 'Clear answers before we start.',
    items: siteConfig.faqs.map((f) => ({
      question: f.question,
      answer: f.answer,
    })),
  },
  finalCta: {
    eyebrow: 'Schedule Your Consultation',
    heading: 'Ready to sell more books?',
    description:
      'Book a free strategy call to review your manuscript, Amazon KDP listing, and Goodreads roadmap with our team.',
  },
  aboutPage: {
    eyebrow: 'About Luxe Digitals',
    headline: 'A dedicated publishing and marketing partner built for authors who want real sales.',
    headlineHighlight: 'for authors who want real sales.',
    intro:
      'Too many well-written books stay invisible because their store pages, metadata, and launch campaigns are treated as afterthoughts. Luxe Digitals bridges the gap between finishing a manuscript and running a profitable book release.',
    exploreServices: 'Explore Services',
    yearsEyebrow: 'Years in Existence',
    yearsValue: '4+ Years',
    yearsTitle: 'Built Exclusively Around Book Sales',
    yearsSummary:
      'Over four years of hands-on Amazon KDP setup, Goodreads positioning, and targeted reader outreach across fiction and non-fiction.',
    yearsFooterNote: '50+ Authors Served · $100k+ Book Sales Generated',
    journeyEyebrow: 'Our Track Record',
    journeyHeading: 'Four-plus years of helping authors turn finished manuscripts into active sales.',
    journeySubheading:
      'Every system we run today was refined directly on live author launches, real KDP storefronts, and measurable royalty reports.',
    journeySteps: [
      {
        year: 'Year 01',
        title: 'Storefront Foundations',
        description:
          'Started by fixing underperforming Amazon KDP listings, metadata, blurbs, and category placements so books convert visitors before ads begin.',
      },
      {
        year: 'Year 02',
        title: 'Goodreads & Reader Trust',
        description:
          'Expanded into full Goodreads author positioning, Listopia discovery, and launch coordination to build early reader social proof.',
      },
      {
        year: 'Year 03',
        title: 'Targeted Promotion Systems',
        description:
          'Built repeatable, genre-specific campaign playbooks focused on verified book buyers rather than vanity impressions.',
      },
      {
        year: 'Year 04+',
        title: 'Global Author Agency',
        description:
          'Now trusted by 50+ authors worldwide with over $100k+ in cumulative book sales generated across fiction, non-fiction, and series releases.',
      },
    ],
    whatWeDoEyebrow: 'What We Do',
    whatWeDoHeading: 'End-to-end publishing setup and conversion-focused book marketing.',
    whatWeDoIntro:
      'We combine storefront precision with disciplined promotion so every click has the best chance of turning into a book order.',
    whatWeDoItems: [
      {
        title: 'Amazon KDP Setup & Positioning',
        description:
          'Metadata architecture, high-intent backend keywords, competitive browse categories, and reader-ready sales blurbs.',
      },
      {
        title: 'Goodreads Optimization & Credibility',
        description:
          'Verified author profiles, clean series linking, and discovery placement so readers trust your book at first glance.',
      },
      {
        title: 'Targeted Launch & Promo Campaigns',
        description:
          'Pre-order momentum, release-week visibility, and genre-matched reader outreach designed around real unit sales.',
      },
      {
        title: 'Ongoing Sales Growth Strategy',
        description:
          'Pricing cadence, conversion reviews, and catalog scaling to keep orders flowing months after launch day.',
      },
    ],
    whoForEyebrow: 'Who We Do It For',
    whoForHeading: 'Serious writers across fiction, non-fiction, and backlist catalogs.',
    whoForIntro:
      'Whether you are releasing your debut title or reviving an existing series, we tailor every step to your genre and reader.',
    whoForItems: [
      {
        title: 'Independent & Self-Published Authors',
        description:
          'Writers publishing directly on Amazon KDP who want agency-level storefront setup and launch discipline without trial and error.',
      },
      {
        title: 'Fiction & Multi-Book Series Writers',
        description:
          'Romance, thriller, mystery, fantasy, and literary authors building consistent read-through and loyal series followers.',
      },
      {
        title: 'Non-Fiction Experts & Founders',
        description:
          'Consultants, business leaders, and memoirists turning expertise into a credible, high-converting Amazon release.',
      },
      {
        title: 'Published Authors Seeking Momentum',
        description:
          'Writers with live books whose sales slowed after launch week and need a clear storefront and campaign reset.',
      },
    ],
    goalsEyebrow: 'Our Goals & Standard',
    goalsHeading: 'Built on three clear goals for every book we represent.',
    goalsSubheading:
      'Our aim is straightforward: eliminate wasted promotion spend and give worthy books the commercial visibility they deserve.',
    leadershipQuote:
      'Every author invests months or years into writing a book. Our job is to make sure the publishing setup, positioning, and marketing honor that work with clear, measurable sales.',
    leadershipByline: 'Mr Samson (Founder & CEO) & Mr Moses (COO) · Luxe Digitals',
    pillars: [
      {
        title: 'Replace Guesswork With Measurable Sales',
        description:
          'Before spending a dollar on promotions, we align your Amazon KDP listing, categories, blurb, and Goodreads profile around buyer conversion.',
      },
      {
        title: 'Protect Author Royalties & Ad Spend',
        description:
          'Every campaign focuses strictly on verified genre readers rather than broad vanity impressions, keeping focus on unit orders and return.',
      },
      {
        title: 'Build Lasting Reader Trust Worldwide',
        description:
          'From discovery call through post-launch scaling, leadership stays directly involved so authors build careers that grow release after release.',
      },
    ],
  },
  contact: {
    pageEyebrow: 'Contact Us',
    pageHeading: 'Start a conversation about your book.',
    pageSubheading:
      'Send your book details below, reach out on WhatsApp, or jump straight to our strategy call calendar.',
    pageBookingCta: 'Schedule a Strategy Call',
    eyebrow: 'Get in Touch',
    heading: 'Tell us about your book and your sales goals.',
    description:
      'Share where you are in your publishing journey, whether you are preparing a first Amazon KDP release or aiming to revive sales on an existing catalog.',
    emailLabel: 'Email',
    phoneLabel: 'Phone',
    whatsappLabel: 'WhatsApp',
    socialsLabel: 'Social Channels',
    locationNote: siteConfig.contact.locationNote,
    form: {
      nameLabel: 'Your Name',
      namePlaceholder: 'Jane Author',
      emailLabel: 'Email Address',
      emailPlaceholder: 'author@example.com',
      bookTitleLabel: 'Book Title',
      bookTitlePlaceholder: 'Title or working title',
      genreLabel: 'Genre',
      genrePlaceholder: 'e.g. Thriller, Romance, Business',
      messageLabel: 'Message',
      messagePlaceholder:
        'Tell us about your launch timeline, whether your book is already on Amazon or Goodreads, and what sales goals you have in mind.',
      submitButton: 'Request Strategy Call',
      successTitlePrefix: 'Thank you,',
      successTitleSuffix: 'Your inquiry is ready.',
      successBodyPrefix: 'We have captured your details for',
      successBodyMiddle: 'A strategist from Luxe Digitals will follow up at',
      sendAnother: 'Send Another Inquiry',
      errors: {
        name: 'Please enter your name.',
        emailRequired: 'Please enter your email address.',
        emailInvalid: 'Please enter a valid email address.',
        bookTitle: 'Please enter your book title or working title.',
        genre: 'Please select or enter your book genre.',
        message: 'Please share a few details about your goals (at least 10 characters).',
      },
    },
  },
  booking: {
    eyebrow: 'Free Author Consultation',
    heading: 'Book a Free Strategy Call',
    subheading:
      'Choose a day and time below to review your manuscript, Amazon KDP setup, Goodreads presence, and sales roadmap with Luxe Digitals.',
    overviewLabel: 'Call Overview',
    sessionDuration: '30-Minute Free Strategy Call',
    bullets: [
      '30 minutes of focused one-on-one strategy tailored to your book.',
      'Review of your Amazon KDP listing, Goodreads profile, and launch timeline.',
      'Remote video or voice call, open to authors worldwide.',
    ],
    preferMessage: 'Prefer to send a quick message first?',
    goToContact: 'Go to the Contact Page',
    step1Label: '1. What would you like to focus on?',
    step2Label: '2. Select a day and time',
    step3Label: '3. Your author details',
    topics: [
      'Book Marketing & Launch Campaign',
      'Amazon KDP & Goodreads Setup',
      'Sales Growth & Conversion Audit',
    ],
    nameLabel: 'Full Name',
    emailLabel: 'Email Address',
    bookTitleLabel: 'Book Title',
    genreLabel: 'Genre',
    stageLabel: 'Publishing Stage',
    stages: [
      'Ready to launch soon',
      'Already live on Amazon',
      'Manuscript in progress',
      'Series / Backlist catalog',
    ],
    notesLabel: 'Anything else you would like us to prepare? (Optional)',
    notesPlaceholder: 'Share your Amazon or Goodreads link, launch target date, or questions.',
    confirmButton: 'Confirm Free Strategy Call',
    confirmedTitlePrefix: 'Your strategy call request is confirmed,',
    confirmedBodyPrefix: 'We have reserved your preferred slot for',
    confirmedBodyMiddle: 'to discuss',
    confirmedBodySuffix: 'Confirmation details will be sent to',
    focusLabel: 'Focus:',
    genreStageLabel: 'Genre & Stage:',
    modifyButton: 'Modify Time Slot',
    backHomeButton: 'Back to Home',
    errors: {
      date: 'Please pick a preferred day.',
      time: 'Please choose a time slot.',
      name: 'Please enter your name.',
      emailRequired: 'Please enter your email address.',
      emailInvalid: 'Please enter a valid email address.',
      bookTitle: 'Please enter your book title.',
      genre: 'Please enter your genre.',
    },
  },
  footer: {
    tagline: siteConfig.brand.tagline,
    bookingLink: 'Booking',
    copyrightSuffix: 'All rights reserved.',
    regionLabel: 'Region & Language',
  },
  whatsapp: {
    ariaLabel: 'Chat with Luxe Digitals on WhatsApp',
    buttonLabel: 'WhatsApp',
    prefillMessage: siteConfig.contact.whatsappPrefillMessage,
  },
};
