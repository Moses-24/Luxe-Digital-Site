import {useState} from 'react';
import {siteConfig, type PageRoute} from '../config/siteConfig';
import {useRouter} from '../context/RouterContext';
import {useLanguage} from '../context/LanguageContext';
import {LanguageSelector} from './LanguageSelector';
import {ThemeToggle} from './ThemeToggle';

function SocialLogo({name}: {name: string}) {
  if (name === 'Instagram') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4.5 w-4.5"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4.5 w-4.5"
      aria-hidden="true"
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.76a8.18 8.18 0 0 0 4.76 1.52V6.84a4.85 4.85 0 0 1-1-.15z" />
    </svg>
  );
}

export function Footer() {
  const {navigate} = useRouter();
  const {t} = useLanguage();
  const [logoError, setLogoError] = useState(false);

  const handleNav = (route: PageRoute) => {
    navigate(route);
  };

  const navItems: {label: string; route: PageRoute}[] = [
    {label: t.nav.home, route: '/'},
    {label: t.nav.about, route: '/about'},
    {label: t.nav.services, route: '/services'},
    {label: t.nav.contact, route: '/contact'},
  ];

  return (
    <footer className="figma-footer-dark border-t border-[#D6B260]/20 text-[#FBF9F5]">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                handleNav('/');
              }}
              aria-label={`${siteConfig.brand.name} ${t.nav.home}`}
              className="inline-block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D6B260]"
            >
              {!logoError ? (
                <span className="block h-13 w-36 overflow-hidden rounded-xl bg-[#FBF9F5]">
                  <img
                    src={siteConfig.brand.logoUrl}
                    alt={siteConfig.brand.logoAlt}
                    loading="lazy"
                    onError={() => setLogoError(true)}
                    className="h-full w-full object-cover object-center scale-[1.35] mix-blend-multiply"
                  />
                </span>
              ) : (
                <span className="font-serif text-xl font-semibold tracking-tight text-[#FBF9F5]">
                  {siteConfig.brand.name}
                </span>
              )}
            </a>
            <p className="mt-2.5 text-sm text-[#FBF9F5]/70">{t.footer.tagline}</p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
            {navItems.map((item) => (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.route);
                }}
                className="text-sm text-[#FBF9F5]/80 hover:text-[#D6B260] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
            <a
              href="/booking"
              onClick={(e) => {
                e.preventDefault();
                handleNav('/booking');
              }}
              className="text-sm font-medium text-[#D6B260] hover:text-[#FBF9F5] transition-colors whitespace-nowrap"
            >
              {t.footer.bookingLink}
            </a>
          </nav>

          <div className="flex flex-wrap items-center gap-3">
            {siteConfig.contact.socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                title={`${social.name} (${social.handle})`}
                aria-label={`${siteConfig.brand.name} on ${social.name} (${social.handle})`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#FBF9F5]/14 bg-[#FBF9F5]/5 text-[#FBF9F5]/80 transition-colors hover:border-[#D6B260]/60 hover:text-[#D6B260] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B260]"
              >
                <SocialLogo name={social.name} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#FBF9F5]/12 pt-6 text-xs text-[#FBF9F5]/60 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <p>
              &copy; {siteConfig.brand.copyrightYear} {siteConfig.brand.name}.{' '}
              {t.footer.copyrightSuffix}
            </p>
            <span aria-hidden="true">·</span>
            <a
              href={`mailto:${siteConfig.contact.emailPlaceholder}`}
              dir="ltr"
              className="hover:text-[#D6B260] transition-colors"
            >
              {siteConfig.contact.emailPlaceholder}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={`tel:+${siteConfig.contact.whatsappNumberPlaceholder}`}
              dir="ltr"
              className="hover:text-[#D6B260] transition-colors"
            >
              {siteConfig.contact.whatsappDisplayPlaceholder}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <ThemeToggle variant="segmented" surface="dark" />
            <div className="flex items-center gap-3">
              <span className="text-xs text-[#FBF9F5]/65">{t.footer.regionLabel}</span>
              <LanguageSelector variant="dark" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
