# Luxe Digitals

Website for **Luxe Digitals**, a book marketing and publishing agency helping independent and traditionally published authors with Amazon KDP setup, Goodreads positioning, and targeted book launch campaigns.

## Features

- **Multi-Page Experience:** Home (`/`), About (`/about`), Services (`/services`), Contact (`/contact`), and Strategy Call Booking (`/booking`).
- **Editorial Navy & Gold Design:** Deep navy cards and surfaces accented with top-right and bottom-left champagne-gold corner glows, serif headings (`Playfair Display`), and clean body typography (`DM Sans`).
- **Floating Pill Navigation:** Clean static header at the top of the page that transitions into a floating pill-shaped menu bar on scroll, paired with a gold-accented mobile dropdown menu.
- **Automatic Dark Mode:** Follows the visitor's device/phone light or dark theme preference on load without a white flash, with manual **Light / Dark / Auto** controls in the header, mobile menu, and footer.
- **Author Platforms Marquee:** Continuously sliding, subtly blurred showcase of Amazon, Barnes & Noble Booksellers, Goodreads, and Google Play Books directly beneath the hero section (pauses and sharpens on hover, respects reduced-motion preferences).
- **Results Showcase:** Scrollable gallery of Amazon KDP and Seller Central sales reporting screenshots with a full-screen lightbox viewer.
- **12-Language Support:** Full localization across English, Spanish, French, Portuguese, German, Italian, Dutch, Arabic (RTL), Chinese, Japanese, Korean, and Hindi.
- **Email-Connected Forms:** Both the Contact form and Strategy Call Booking form submit author inquiries directly to the company inbox via [Web3Forms](https://web3forms.com/) using `FormData`, with validation, loading indicators, spam protection, and error handling.
- **Direct Contact Channels:** Clickable email, phone, and floating WhatsApp button alongside Instagram and TikTok brand links.

## Tech Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4
- Motion (`motion/react`)
- Lucide React

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Optional environment configuration:
   Copy `.env.example` to `.env` if you want to override the default Web3Forms access key:
   ```bash
   VITE_WEB3FORMS_ACCESS_KEY="your-web3forms-access-key"
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```
   The app runs on `http://localhost:3000`.

## Available Scripts

- `npm run dev` : Start the Vite development server on port 3000.
- `npm run build` : Build the production bundle into `dist/`.
- `npm run preview` : Preview the production build locally.
- `npm run lint` : Run TypeScript type checking (`tsc --noEmit`).
- `npm run clean` : Remove build artifacts (`dist/`).

## Configuration

Most site content, links, and contact details are centralized in `src/config/siteConfig.ts`:

- **Brand & Logo:** `siteConfig.brand`
- **Hero & Platform Logos:** `siteConfig.hero` and `siteConfig.authorPlatforms`
- **Services, Process, Results & Team:** `siteConfig.services`, `siteConfig.processSteps`, `siteConfig.results`, `siteConfig.team`
- **Booking Options:** `siteConfig.booking` (optional `externalBookingUrl` under `siteConfig.ctas` for Calendly/TidyCal)
- **Contact & Form Delivery:** `siteConfig.contact` (email, phone/WhatsApp, socials, and Web3Forms access key)

Localized copy lives inside `src/i18n/`:
- `src/i18n/translations.ts` (English source strings)
- `src/i18n/locales/european.ts` (Spanish, French, Portuguese, German, Italian, Dutch)
- `src/i18n/locales/global.ts` (Arabic, Chinese, Japanese, Korean, Hindi)

## Project Structure

```text
.
├── index.html                  # Document metadata, fonts, and pre-paint theme script
├── public/assets/aistudio/     # Brand logo, team portraits, proof screenshots, and platform logos
├── src/
│   ├── components/             # Navbar, Hero, TrustBar, Services, Results, Team, FAQ, Contact, Footer, toggles
│   ├── config/siteConfig.ts    # Centralized brand copy, contact details, and media paths
│   ├── context/                # Language, Router, and Theme providers
│   ├── i18n/                   # Translation types and 12 locale packs
│   ├── pages/                  # About, Services, Contact, and Booking pages
│   ├── utils/web3forms.ts      # Web3Forms submission helper
│   ├── App.tsx                 # App shell, routes, and providers
│   ├── index.css               # Tailwind v4 setup, theme gradients, and marquee animation
│   └── main.tsx                # React entry point
├── .env.example                # Environment variable reference
├── package.json
└── vite.config.ts
```

## Contact

- **Email:** luxedigitals2411@gmail.com
- **Phone / WhatsApp:** +1 (346) 448-6120
- **Instagram:** [@luxe_digitals24](https://www.instagram.com/luxe_digitals24/)
- **TikTok:** [@luxe.digitals1](https://www.tiktok.com/@luxe.digitals1)
