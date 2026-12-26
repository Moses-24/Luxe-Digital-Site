import {ArrowDownRight, ArrowRight} from 'lucide-react';
import {motion} from 'motion/react';
import {siteConfig} from '../config/siteConfig';
import {useRouter} from '../context/RouterContext';
import {useLanguage} from '../context/LanguageContext';
import {BookEditorialVisual} from './BookEditorialVisual';

function renderHighlightedHeadline(headline: string, highlight?: string) {
  if (!highlight) return headline;
  const idx = headline.indexOf(highlight);
  if (idx === -1) return headline;
  return (
    <>
      {headline.slice(0, idx)}
      <span className="text-[#9C7625] dark:text-[#D6B260]">{highlight}</span>
      {headline.slice(idx + highlight.length)}
    </>
  );
}

export function Hero() {
  const {navigate} = useRouter();
  const {t} = useLanguage();

  const marqueeHalf = [...siteConfig.authorPlatforms, ...siteConfig.authorPlatforms];

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-5 pt-12 pb-12 sm:px-8 sm:pt-18 sm:pb-16 lg:pt-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{opacity: 0, y: 24}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.85, ease: [0.22, 1, 0.36, 1]}}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <h1
              className="font-serif font-semibold tracking-tight text-[#0B1222] dark:text-[#F5F1E8] [text-wrap:balance]"
              style={{fontSize: 'clamp(2.25rem, 4.1vw, 3.65rem)', lineHeight: 1.07}}
            >
              {renderHighlightedHeadline(t.hero.headline, t.hero.headlineHighlight)}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#475569] dark:text-[#CBD5E1] sm:text-lg">
              {t.hero.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={siteConfig.ctas.externalBookingUrl || siteConfig.ctas.bookingRoute}
                onClick={(e) => {
                  if (!siteConfig.ctas.externalBookingUrl) {
                    e.preventDefault();
                    navigate(siteConfig.ctas.bookingRoute);
                  }
                }}
                className="group inline-flex min-h-12 items-center gap-2.5 rounded-xl bg-[#0B1222] px-6 py-3.5 text-sm font-medium text-[#FBF9F5] shadow-sm transition-all duration-200 hover:bg-[#142038] dark:bg-[#D6B260] dark:text-[#0B1222] dark:hover:bg-[#e1c279] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C7625]"
              >
                <span>{t.nav.bookCallFull}</span>
                <ArrowRight
                  className="h-4 w-4 text-[#D6B260] transition-transform duration-200 group-hover:translate-x-0.5 dark:text-[#0B1222]"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#results"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/', '#results');
                }}
                className="group inline-flex min-h-12 items-center gap-2 rounded-xl border border-[#0B1222]/14 bg-white px-6 py-3.5 text-sm font-medium text-[#0B1222] shadow-2xs transition-all duration-200 hover:border-[#0B1222]/30 hover:bg-[#F5F1E8]/70 dark:border-[#FBF9F5]/16 dark:bg-[#0E1729] dark:text-[#F5F1E8] dark:hover:border-[#D6B260]/50 dark:hover:bg-[#15223B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C7625]"
              >
                <span>{t.hero.secondaryCta}</span>
                <ArrowDownRight
                  className="h-4 w-4 text-[#9C7625] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5 dark:text-[#D6B260]"
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{opacity: 0, y: 26}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.95, delay: 0.18, ease: [0.22, 1, 0.36, 1]}}
            className="lg:col-span-6"
          >
            <BookEditorialVisual />
          </motion.div>
        </div>

        <motion.div
          initial={{opacity: 0, y: 22}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.85, delay: 0.32, ease: [0.22, 1, 0.36, 1]}}
          className="figma-card mt-12 rounded-2xl px-5 py-5 sm:px-7 sm:py-6"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-7">
            <p className="text-center text-sm font-medium leading-snug text-[#334155] dark:text-[#E2E8F0] lg:max-w-[260px] lg:shrink-0 lg:border-e lg:border-[#0B1222]/10 lg:pe-7 lg:text-start dark:lg:border-[#FBF9F5]/12">
              {t.hero.platformsLabel}
            </p>

            <div
              dir="ltr"
              className="platform-marquee-wrapper platform-marquee-mask relative min-w-0 flex-1 overflow-hidden py-1.5 dark:rounded-xl dark:border dark:border-[#D6B260]/22 dark:bg-[#EAE5DB]/95 dark:px-2"
              aria-label={t.hero.platformsLabel}
            >
              <div className="platform-marquee-track">
                <div className="flex shrink-0 items-center gap-10 pe-10 sm:gap-14 sm:pe-14">
                  {marqueeHalf.map((platform, idx) => (
                    <div
                      key={`${platform.id}-a-${idx}`}
                      className={`group/logo flex shrink-0 items-center justify-center ${platform.frameClass}`}
                      title={platform.name}
                    >
                      <img
                        src={platform.imageUrl}
                        alt={idx < siteConfig.authorPlatforms.length ? platform.imageAlt : ''}
                        aria-hidden={idx >= siteConfig.authorPlatforms.length}
                        loading="eager"
                        decoding="async"
                        className={`${platform.imgClass} select-none blur-[1.35px] opacity-80 transition-[filter,opacity,transform] duration-300 group-hover/logo:blur-0 group-hover/logo:opacity-100 group-hover/logo:scale-[1.04]`}
                      />
                    </div>
                  ))}
                </div>
                <div
                  className="flex shrink-0 items-center gap-10 pe-10 sm:gap-14 sm:pe-14"
                  aria-hidden="true"
                >
                  {marqueeHalf.map((platform, idx) => (
                    <div
                      key={`${platform.id}-b-${idx}`}
                      className={`group/logo flex shrink-0 items-center justify-center ${platform.frameClass}`}
                      title={platform.name}
                    >
                      <img
                        src={platform.imageUrl}
                        alt=""
                        loading="eager"
                        decoding="async"
                        className={`${platform.imgClass} select-none blur-[1.35px] opacity-80 transition-[filter,opacity,transform] duration-300 group-hover/logo:blur-0 group-hover/logo:opacity-100 group-hover/logo:scale-[1.04]`}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
