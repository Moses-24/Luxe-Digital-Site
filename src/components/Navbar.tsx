import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {Menu, X} from 'lucide-react';
import {siteConfig, type PageRoute} from '../config/siteConfig';
import {useRouter} from '../context/RouterContext';
import {useLanguage} from '../context/LanguageContext';
import {LanguageSelector} from './LanguageSelector';
import {ThemeToggle} from './ThemeToggle';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const {route, navigate} = useRouter();
  const {t} = useLanguage();

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 56;
      setScrolled(next);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const goTo = (target: PageRoute) => {
    setMobileOpen(false);
    navigate(target);
  };

  const navItems: {label: string; route: PageRoute}[] = [
    {label: t.nav.home, route: '/'},
    {label: t.nav.about, route: '/about'},
    {label: t.nav.services, route: '/services'},
    {label: t.nav.contact, route: '/contact'},
  ];

  const renderNavLinks = (compact = false) => (
    <nav
      aria-label="Primary navigation"
      className={`hidden md:flex items-center ${compact ? 'gap-6' : 'gap-7'}`}
    >
      {navItems.map((item) => {
        const isActive = route === item.route;
        return (
          <a
            key={item.route}
            href={item.route}
            onClick={(e) => {
              e.preventDefault();
              goTo(item.route);
            }}
            aria-current={isActive ? 'page' : undefined}
            className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9C7625] ${
              isActive
                ? 'text-[#0B1222] dark:text-[#F5F1E8] underline decoration-2 decoration-[#C59B43] dark:decoration-[#D6B260]'
                : 'text-[#475569] dark:text-[#CBD5E1] hover:text-[#0B1222] dark:hover:text-[#F5F1E8] hover:underline decoration-[#C59B43]/70 dark:decoration-[#D6B260]/70'
            }`}
          >
            {item.label}
          </a>
        );
      })}
    </nav>
  );

  const renderMobileDrawer = (floating: boolean) =>
    mobileOpen ? (
      <nav
        id="mobile-navigation-menu"
        aria-label="Mobile navigation"
        className={
          floating
            ? 'figma-mobile-drawer pointer-events-auto mx-auto mt-2.5 w-full max-w-4xl rounded-3xl border p-5 shadow-[0_18px_40px_-14px_rgba(11,18,34,0.22),inset_0_1px_0_rgba(214,178,96,0.2)] backdrop-blur-xl dark:shadow-[0_22px_48px_-12px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(214,178,96,0.22)] md:hidden'
            : 'figma-mobile-drawer border-y px-5 py-5 shadow-[0_14px_30px_-16px_rgba(11,18,34,0.18),inset_0_1px_0_rgba(214,178,96,0.18)] backdrop-blur-xl dark:shadow-[0_18px_40px_-14px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(214,178,96,0.2)] md:hidden'
        }
      >
        <div className="flex flex-col gap-1">
          {navItems.map((item) => {
            const isActive = route === item.route;
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  goTo(item.route);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`flex min-h-11 items-center justify-between rounded-xl px-3.5 text-base font-medium transition-colors ${
                  isActive
                    ? 'bg-[#C59B43]/14 text-[#0B1222] font-semibold ring-1 ring-[#C59B43]/32 dark:bg-[#D6B260]/18 dark:text-[#F5F1E8] dark:ring-[#D6B260]/36'
                    : 'text-[#334155] hover:bg-[#C59B43]/8 hover:text-[#0B1222] dark:text-[#CBD5E1] dark:hover:bg-[#D6B260]/10 dark:hover:text-[#F5F1E8]'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#9C7625] dark:bg-[#D6B260]"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#C59B43]/24 pt-4 dark:border-[#D6B260]/24">
            <span className="text-xs font-medium text-[#475569] dark:text-[#E2D9C4]">Appearance</span>
            <ThemeToggle variant="segmented" />
          </div>

          <div className="mt-2 flex items-center justify-between border-t border-[#C59B43]/24 pt-3 dark:border-[#D6B260]/24">
            <span className="text-xs font-medium text-[#475569] dark:text-[#E2D9C4]">
              {t.nav.languageLabel}
            </span>
            <LanguageSelector variant="light" />
          </div>

          <a
            href={siteConfig.ctas.externalBookingUrl || siteConfig.ctas.bookingRoute}
            onClick={(e) => {
              if (!siteConfig.ctas.externalBookingUrl) {
                e.preventDefault();
                goTo(siteConfig.ctas.bookingRoute);
              } else {
                setMobileOpen(false);
              }
            }}
            className="mt-3 flex min-h-11 items-center justify-center rounded-full border border-[#C59B43]/40 bg-[#0B1222] px-5 py-3 text-sm font-medium text-[#FBF9F5] shadow-sm transition-colors hover:bg-[#142038] dark:border-[#D6B260]/40 dark:bg-[#D6B260] dark:text-[#0B1222] dark:hover:bg-[#e1c279]"
          >
            {t.nav.bookCallFull}
          </a>
        </div>
      </nav>
    ) : null;

  return (
    <>
      {/* Static clean top header visible at the top of the page before scrolling */}
      <header className="relative z-30 w-full">
        <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              goTo('/');
            }}
            aria-label={`${siteConfig.brand.name} ${t.nav.home}`}
            className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9C7625]"
          >
            {!logoError ? (
              <span className="block h-11 w-30 overflow-hidden sm:h-12 sm:w-32 dark:rounded-xl dark:bg-[#FBF9F5]">
                <img
                  src={siteConfig.brand.logoUrl}
                  alt={siteConfig.brand.logoAlt}
                  onError={() => setLogoError(true)}
                  className="h-full w-full object-cover object-center scale-[1.35] mix-blend-multiply"
                />
              </span>
            ) : (
              <span className="font-serif text-xl font-semibold tracking-tight text-[#0B1222] dark:text-[#F5F1E8] whitespace-nowrap">
                {siteConfig.brand.name}
              </span>
            )}
          </a>

          {renderNavLinks(false)}

          <div className="flex items-center gap-2.5 shrink-0">
            <ThemeToggle />

            <a
              href={siteConfig.ctas.externalBookingUrl || siteConfig.ctas.bookingRoute}
              onClick={(e) => {
                if (!siteConfig.ctas.externalBookingUrl) {
                  e.preventDefault();
                  goTo(siteConfig.ctas.bookingRoute);
                }
              }}
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#0B1222] px-5 py-2.5 text-sm font-medium text-[#FBF9F5] shadow-xs transition-all duration-200 hover:bg-[#142038] dark:bg-[#D6B260] dark:text-[#0B1222] dark:hover:bg-[#e1c279] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C7625]"
            >
              {t.nav.bookCallShort}
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-menu"
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C59B43]/35 text-[#0B1222] transition-colors hover:bg-[#C59B43]/10 dark:border-[#D6B260]/35 dark:text-[#D6B260] dark:hover:bg-[#D6B260]/12 md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C7625]"
            >
              {mobileOpen && !scrolled ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {!scrolled && renderMobileDrawer(false)}
      </header>

      {/* Floating pill-shaped navigation bar that appears only on scroll */}
      <AnimatePresence>
        {scrolled && (
          <motion.div
            initial={{opacity: 0, y: -18, scale: 0.97}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, y: -14, scale: 0.98}}
            transition={{duration: 0.28, ease: [0.22, 1, 0.36, 1]}}
            className="pointer-events-none fixed inset-x-0 top-3.5 z-40 px-4 sm:px-6"
          >
            <div className="pointer-events-auto mx-auto flex h-13 w-full max-w-4xl items-center justify-between gap-4 rounded-full border border-[#0B1222]/12 bg-[#FBF9F5]/92 px-4 shadow-[0_14px_38px_-12px_rgba(11,18,34,0.22),0_2px_8px_rgba(11,18,34,0.06)] ring-1 ring-[#C59B43]/18 backdrop-blur-xl dark:border-[#D6B260]/25 dark:bg-[#0C1526]/92 dark:shadow-[0_18px_44px_-12px_rgba(0,0,0,0.65)] dark:ring-[#D6B260]/18 sm:gap-6 sm:px-5">
              {/* Compact smaller logo sized specifically for the floating pill bar */}
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  goTo('/');
                }}
                aria-label={`${siteConfig.brand.name} ${t.nav.home}`}
                className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C7625]"
              >
                {!logoError ? (
                  <span className="block h-8 w-22 overflow-hidden rounded-full sm:h-8.5 sm:w-24 dark:bg-[#FBF9F5]">
                    <img
                      src={siteConfig.brand.logoUrl}
                      alt={siteConfig.brand.logoAlt}
                      onError={() => setLogoError(true)}
                      className="h-full w-full object-cover object-center scale-[1.3] mix-blend-multiply"
                    />
                  </span>
                ) : (
                  <span className="font-serif text-base font-semibold tracking-tight text-[#0B1222] dark:text-[#F5F1E8] whitespace-nowrap">
                    {siteConfig.brand.name}
                  </span>
                )}
              </a>

              {renderNavLinks(true)}

              <div className="flex items-center gap-2 shrink-0">
                <ThemeToggle compact />

                <a
                  href={siteConfig.ctas.externalBookingUrl || siteConfig.ctas.bookingRoute}
                  onClick={(e) => {
                    if (!siteConfig.ctas.externalBookingUrl) {
                      e.preventDefault();
                      goTo(siteConfig.ctas.bookingRoute);
                    }
                  }}
                  className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#0B1222] px-4 py-2 text-xs font-medium text-[#FBF9F5] shadow-xs transition-colors duration-200 hover:bg-[#142038] dark:bg-[#D6B260] dark:text-[#0B1222] dark:hover:bg-[#e1c279] sm:text-sm whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C7625]"
                >
                  {t.nav.bookCallShort}
                </a>

                <button
                  type="button"
                  onClick={() => setMobileOpen((prev) => !prev)}
                  aria-expanded={mobileOpen}
                  aria-controls="mobile-navigation-menu"
                  aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#C59B43]/35 text-[#0B1222] transition-colors hover:bg-[#C59B43]/10 dark:border-[#D6B260]/35 dark:text-[#D6B260] dark:hover:bg-[#D6B260]/12 md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C7625]"
                >
                  {mobileOpen ? (
                    <X className="h-4.5 w-4.5" aria-hidden="true" />
                  ) : (
                    <Menu className="h-4.5 w-4.5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {renderMobileDrawer(true)}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
