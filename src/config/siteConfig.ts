export type PageRoute = '/' | '/about' | '/services' | '/contact' | '/booking';

export interface ProofStat {
  id: string;
  value: number;
  prefix?: string;
  suffix: string;
  label: string;
  detail: string;
}

export interface PlatformLogo {
  id: string;
  name: string;
  imageUrl: string;
  imageAlt: string;
  frameClass: string;
  imgClass: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
  featured?: boolean;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ResultScreenshot {
  id: string;
  title: string;
  caption: string;
  frameType: 'browser' | 'tablet';
  /**
   * Replace with the path to your uploaded Amazon dashboard screenshot,
   * for example: "/assets/amazon-result-1.png" (place files inside /public/assets/).
   */
  imageUrl: string;
  imageAlt: string;
}

export interface TeamMember {
  id: string;
  role: string;
  namePlaceholder: string;
  bioPlaceholder: string;
  imageUrl: string;
  imageAlt: string;
  initials: string;
}

export interface TestimonialPlaceholder {
  id: string;
  label: string;
  quotePlaceholder: string;
  authorPlaceholder: string;
  bookNotePlaceholder: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const siteConfig = {
  brand: {
    name: 'Luxe Digitals',
    tagline: 'Book Marketing & Publishing Agency',
    logoUrl: '/assets/aistudio/logo_of_luxe_dece6ce8.jpg',
    logoAlt: 'Luxe Digitals official brand logo',
    copyrightYear: 2026,
  },
  navigation: [
    {label: 'Home', route: '/' as PageRoute},
    {label: 'About', route: '/about' as PageRoute},
    {label: 'Services', route: '/services' as PageRoute},
    {label: 'Contact', route: '/contact' as PageRoute},
  ],
  ctas: {
    primaryLabel: 'Book a Free Strategy Call',
    navLabel: 'Book a Free Call',
    secondaryLabel: 'See Our Results',
    bookingRoute: '/booking' as PageRoute,
    /**
     * Optional external booking calendar URL (e.g. Calendly or TidyCal).
     * Leave empty to use the built-in interactive Booking page.
     */
    externalBookingUrl: '',
  },
  hero: {
    kicker: 'For Fiction, Non-Fiction & Independent Authors',
    headline: 'Your Book Deserves To Sell. We Make It Happen.',
    headlineHighlight: 'To Sell.',
    subheadline:
      'Luxe Digitals partners with writers to handle Amazon KDP setup, Goodreads positioning, and targeted book marketing built for steady, measurable sales.',
    platformsLabel: 'Authors who used our services, used these platforms:',
  },
  authorPlatforms: [
    {
      id: 'amazon',
      name: 'Amazon',
      imageUrl: '/assets/aistudio/amazon_logo_full.png',
      imageAlt: 'Amazon',
      frameClass: 'h-[48px] sm:h-[54px] w-[114px] sm:w-[128px]',
      imgClass: 'w-[114px] sm:w-[128px] h-auto max-w-none shrink-0 translate-y-[2px]',
    },
    {
      id: 'barnes-and-noble',
      name: 'Barnes & Noble Booksellers',
      imageUrl: '/assets/aistudio/barnes_noblesnew_f839cf92.png',
      imageAlt: 'Barnes & Noble Booksellers',
      frameClass: 'h-[48px] sm:h-[54px] w-[158px] sm:w-[178px] overflow-hidden',
      imgClass: 'w-[158px] sm:w-[178px] h-auto max-w-none shrink-0 -translate-y-[1px]',
    },
    {
      id: 'goodreads',
      name: 'Goodreads',
      imageUrl: '/assets/aistudio/goodreadsnew_4d1644af.png',
      imageAlt: 'Goodreads',
      frameClass: 'h-[48px] sm:h-[54px] w-[144px] sm:w-[162px] overflow-hidden',
      imgClass: 'w-[144px] sm:w-[162px] h-auto max-w-none shrink-0',
    },
    {
      id: 'google-play-books',
      name: 'Google Play Books',
      imageUrl: '/assets/aistudio/googlePlayNew_ce04adc6.png',
      imageAlt: 'Google Play Books',
      frameClass: 'h-[48px] sm:h-[54px] w-[124px] sm:w-[140px] overflow-hidden',
      imgClass: 'h-[62px] sm:h-[70px] w-auto max-w-none shrink-0',
    },
  ] satisfies PlatformLogo[],
  about: {
    headline: 'A dedicated publishing and marketing partner built for authors who want real sales.',
    intro:
      'Too many well-written books stay invisible because their store pages, metadata, and launch campaigns are treated as afterthoughts. Luxe Digitals bridges the gap between finishing a manuscript and running a profitable book release.',
    pillars: [
      {
        title: 'Storefront Precision First',
        description:
          'Before spending a dollar on ads or outreach, we make sure your Amazon KDP listing, categories, blurb, and Goodreads profile convert browsers into buyers.',
      },
      {
        title: 'Reader-Driven Campaigns',
        description:
          'Every campaign targets verified genre readers rather than broad vanity impressions, keeping focus on unit sales and royalty return.',
      },
      {
        title: 'Direct Senior Attention',
        description:
          'With 50+ authors served over 4+ years, our leadership stays hands-on from discovery call through launch and post-release scaling.',
      },
    ],
  },
  proofStats: [
    {
      id: 'authors',
      value: 50,
      prefix: '',
      suffix: '+',
      label: 'Authors Worked With',
      detail: 'Independent and traditionally published writers across fiction and non-fiction.',
    },
    {
      id: 'sales',
      value: 100,
      prefix: '$',
      suffix: 'k+',
      label: 'In Book Sales Generated',
      detail: 'Cumulative royalty and retail revenue driven across client campaigns.',
    },
    {
      id: 'experience',
      value: 4,
      prefix: '',
      suffix: '+',
      label: 'Years of Experience',
      detail: 'Dedicated hands-on publishing setup and reader-acquisition expertise.',
    },
  ] satisfies ProofStat[],
  services: [
    {
      number: '01',
      title: 'Book Marketing and Promotion',
      description:
        'Put your book directly in front of active buyers through curated reader outreach, targeted promotional placements, and consistent conversion messaging.',
      deliverables: [
        'Reader audience targeting',
        'Promotional campaign calendar',
        'Conversion-focused ad creative',
      ],
      featured: true,
    },
    {
      number: '02',
      title: 'Sales Growth Strategy',
      description:
        'Move beyond temporary launch spikes with pricing plans, category positioning, and long-term merchandising built for ongoing royalties.',
      deliverables: [
        'Pricing and promo sequencing',
        'Category and keyword mapping',
        'Funnel review from click to checkout',
      ],
      featured: true,
    },
    {
      number: '03',
      title: 'Amazon Publishing Setup',
      description:
        'Launch cleanly on Amazon KDP with properly structured metadata, high-converting book descriptions, backend keywords, and A+ Content readiness.',
      deliverables: [
        'KDP title and metadata setup',
        'Sales-driven blurb formatting',
        'Category and keyword selection',
      ],
    },
    {
      number: '04',
      title: 'Goodreads Setup and Optimization',
      description:
        'Build a credible reader hub with an optimized Goodreads author profile, clean book listings, Listopia placement guidance, and reader-facing polish.',
      deliverables: [
        'Author profile configuration',
        'Book listing and series linking',
        'Listopia and reader discovery setup',
      ],
    },
    {
      number: '05',
      title: 'Author Branding and Visibility',
      description:
        'Present a cohesive, trustworthy author presence so readers who discover one book stay connected for every future release.',
      deliverables: [
        'Author positioning narrative',
        'Reader magnet and newsletter hooks',
        'Cross-platform profile alignment',
      ],
    },
    {
      number: '06',
      title: 'Launch Campaigns',
      description:
        'Coordinate pre-order momentum, release-week visibility, and early reader traction so your book enters the market with strong social proof.',
      deliverables: [
        'Pre-launch countdown plan',
        'Release-week promotional push',
        'Early review outreach workflow',
      ],
    },
  ] satisfies ServiceItem[],
  processSteps: [
    {
      step: '01',
      title: 'Discovery Call',
      description:
        'We review your manuscript, genre, current store pages, and sales targets to see where the fastest growth opportunities sit.',
    },
    {
      step: '02',
      title: 'Custom Strategy',
      description:
        'You receive a clear action plan covering your Amazon KDP listing, Goodreads presence, audience angles, and launch timeline.',
    },
    {
      step: '03',
      title: 'Launch and Promote',
      description:
        'Our team executes your publishing setup, sharpens your sales copy, and rolls out targeted promotions aimed at genuine book buyers.',
    },
    {
      step: '04',
      title: 'Track and Scale',
      description:
        'We monitor conversion data and sales velocity closely, doubling down on the channels that turn clicks into consistent book orders.',
    },
  ] satisfies ProcessStep[],
  results: [
    {
      id: 'result-1',
      title: 'KDP Royalties Estimator: $2,177.61',
      caption:
        'Single-title Amazon KDP Royalties Estimator snapshot showing $2,177.61 in estimated royalties across a 26-day campaign window.',
      frameType: 'browser',
      imageUrl: '/assets/aistudio/proof1_c8451ea6.jpg',
      imageAlt: 'Amazon KDP Royalties Estimator screenshot showing $2,177.61 in estimated royalties for 1 book',
    },
    {
      id: 'result-2',
      title: 'Amazon Business Reports: $91,567.57',
      caption:
        'Amazon Seller Central Business Reports snapshot tracking 4,460 units ordered and $91,567.57 in ordered product sales.',
      frameType: 'browser',
      imageUrl: '/assets/aistudio/proof2_d840d7c4.jpg',
      imageAlt: 'Amazon Business Reports dashboard screenshot showing $91,567.57 in ordered product sales and 4,460 units ordered',
    },
    {
      id: 'result-3',
      title: 'KDP Monthly Dashboard: $1,349.69',
      caption:
        'Kindle Direct Publishing monthly dashboard capturing 148 processed book orders and $1,349.69 in estimated royalties.',
      frameType: 'tablet',
      imageUrl: '/assets/aistudio/proof3_64ed4a2e.jpg',
      imageAlt: 'Kindle Direct Publishing dashboard screenshot showing $1,349.69 in estimated royalties and 148 processed orders',
    },
  ] satisfies ResultScreenshot[],
  team: [
    {
      id: 'ceo',
      role: 'Founder & Chief Executive Officer',
      namePlaceholder: 'Mr Samson',
      bioPlaceholder:
        'With 4+ years in book marketing, he leads the company\'s strategy and works directly with authors to turn their books into sales.',
      imageUrl: '/assets/aistudio/Ceo_img_157c78f0.jpg',
      imageAlt: 'Portrait of Mr Samson, Founder and CEO of Luxe Digitals',
      initials: 'CEO',
    },
    {
      id: 'coo',
      role: 'Chief Operating Officer',
      namePlaceholder: 'Mr Moses',
      bioPlaceholder:
        'He runs campaign delivery, from Amazon and Goodreads setup to launch day, so every author gets a smooth process and clear results.',
      imageUrl: '/assets/aistudio/Coo_img_38a2a39a.png',
      imageAlt: 'Portrait of Mr Moses, Chief Operating Officer of Luxe Digitals',
      initials: 'COO',
    },
  ] satisfies TeamMember[],
  testimonials: [
    {
      id: 'testimonial-1',
      label: 'Fiction Author · Amazon KDP',
      quotePlaceholder:
        '"Luxe Digitals reworked my Amazon KDP categories, blurb, and launch ads from scratch. Within weeks, daily orders became steady instead of disappearing after release week."',
      authorPlaceholder: 'Hannah Brooks',
      bookNotePlaceholder: 'Contemporary Romance Author · Amazon KDP',
    },
    {
      id: 'testimonial-2',
      label: 'Non-Fiction Author · Amazon & Goodreads',
      quotePlaceholder:
        '"Mr Samson and Mr Moses handled our entire Amazon setup and Goodreads profile with real care. Readers finally found the book in the right niche, and sales followed right away."',
      authorPlaceholder: 'Marcus Reid',
      bookNotePlaceholder: 'Business & Leadership Author · Amazon KDP',
    },
    {
      id: 'testimonial-3',
      label: 'Series Author · Launch Campaign',
      quotePlaceholder:
        '"Every update was clear, practical, and tied to actual book sales. Optimizing my backlist and Goodreads presence gave my series consistent monthly traction on Amazon."',
      authorPlaceholder: 'Claire Thornton',
      bookNotePlaceholder: 'Mystery & Thriller Author · Amazon KDP',
    },
  ] satisfies TestimonialPlaceholder[],
  faqs: [
    {
      id: 'pricing',
      question: 'How does Luxe Digitals structure pricing?',
      answer:
        'Every book has different needs depending on whether you require full Amazon KDP and Goodreads setup, a release campaign, or ongoing sales growth management. After a short discovery call, we provide a clear, fixed-scope proposal with transparent deliverables and no surprise retainers.',
    },
    {
      id: 'timelines',
      question: 'How long does a publishing setup or marketing campaign take?',
      answer:
        'Amazon KDP and Goodreads profile optimization typically takes 7 to 14 days from kickoff. Full book launch campaigns run best over a 4 to 8 week window, giving us time to polish your store pages, build pre-launch momentum, and optimize promotions once sales data comes in.',
    },
    {
      id: 'genres',
      question: 'Which book genres do you work with?',
      answer:
        'We work across both fiction and non-fiction, including romance, thriller, fantasy, literary fiction, business, self-help, memoir, and specialized guides. During your discovery call, we evaluate reader demand and category fit for your specific title.',
    },
    {
      id: 'requirements',
      question: 'What do authors need to provide before we begin?',
      answer:
        'To get started, we ask for your manuscript or final book files, cover artwork (or concept notes if you are still finalizing), your current Amazon or Goodreads links if already published, and a brief overview of your target reader and sales goals.',
    },
    {
      id: 'publishing-paths',
      question: 'Do you work with both self-published and traditionally published authors?',
      answer:
        'Yes. We regularly support independent authors publishing directly through Amazon KDP, as well as traditionally published and hybrid authors who want stronger personal marketing, Goodreads visibility, and direct reader-acquisition support beyond what their publisher provides.',
    },
  ] satisfies FaqItem[],
  booking: {
    sessionDuration: '30-Minute Free Strategy Call',
    topics: [
      'Book Marketing & Launch Campaign',
      'Amazon KDP & Goodreads Setup',
      'Sales Growth & Conversion Audit',
    ],
    timeSlots: ['09:30 AM', '11:00 AM', '01:30 PM', '03:00 PM', '04:30 PM'],
    timezones: ['EST (New York)', 'GMT (London)', 'PST (Los Angeles)', 'WAT (Lagos)'],
  },
  contact: {
    web3formsAccessKey:
      import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '491c125e-fbe7-426d-bbdf-79d707bfd659',
    emailPlaceholder: 'luxedigitals2411@gmail.com',
    whatsappNumberPlaceholder: '13464486120',
    whatsappDisplayPlaceholder: '+1 (346) 448-6120',
    whatsappPrefillMessage:
      'Hello Luxe Digitals, I would like to discuss marketing and publishing support for my book.',
    locationNote: 'Remote Worldwide: Working With Authors Globally',
    socials: [
      {
        name: 'Instagram',
        handle: '@luxe_digitals24',
        href: 'https://www.instagram.com/luxe_digitals24/',
      },
      {
        name: 'TikTok',
        handle: '@luxe.digitals1',
        href: 'https://www.tiktok.com/@luxe.digitals1',
      },
    ],
  },
};
