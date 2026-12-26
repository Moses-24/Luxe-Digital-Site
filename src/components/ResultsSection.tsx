import {useEffect, useRef, useState} from 'react';
import {ChevronLeft, ChevronRight, Maximize2, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {siteConfig, type ResultScreenshot} from '../config/siteConfig';
import {useLanguage} from '../context/LanguageContext';

function DashboardPlaceholderVisual({title}: {title: string}) {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#F8F6F1] via-[#FAF8F4] to-[#EFE8DA] p-5 sm:p-7">
      <div className="flex items-center justify-between border-b border-[#0D1628]/10 pb-3">
        <div className="space-y-1.5">
          <div className="h-2.5 w-32 rounded bg-[#0D1628]/15" />
          <div className="h-2 w-24 rounded bg-[#9C7625]/30" />
        </div>
        <div className="h-6 w-24 rounded border border-[#0D1628]/12 bg-white/80" />
      </div>

      <div className="my-5 flex h-32 items-end gap-2 px-1 sm:gap-3">
        {[24, 34, 30, 44, 52, 48, 64, 72, 68, 86, 94].map((height, idx) => (
          <div
            key={idx}
            className="flex-1 rounded-t-sm"
            style={{
              height: `${height}%`,
              backgroundColor: idx >= 8 ? '#C59B43' : 'rgba(13, 22, 40, 0.14)',
            }}
          />
        ))}
      </div>

      <div className="rounded-lg border border-dashed border-[#0D1628]/20 bg-white/85 px-4 py-3 text-center">
        <p className="text-xs font-semibold text-[#0D1628]">{title}</p>
      </div>
    </div>
  );
}

function ScreenshotFrame({
  item,
  displayTitle,
  inLightbox = false,
}: {
  item: ResultScreenshot;
  displayTitle: string;
  inLightbox?: boolean;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(item.imageUrl) && !imgFailed;

  return (
    <div
      className={`overflow-hidden border border-[#0B1222]/10 dark:border-[#FBF9F5]/12 bg-white dark:bg-[#0B1424] shadow-2xs ${
        item.frameType === 'tablet'
          ? 'rounded-2xl bg-[#F5F1E8] dark:bg-[#131F35] p-2'
          : 'rounded-xl'
      }`}
    >
      {item.frameType === 'browser' ? (
        <div className="flex items-center justify-between border-b border-[#0B1222]/8 dark:border-[#FBF9F5]/10 bg-[#F5F1E8] dark:bg-[#131F35] px-4 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#0B1222]/20 dark:bg-[#F5F1E8]/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#0B1222]/20 dark:bg-[#F5F1E8]/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#0B1222]/20 dark:bg-[#F5F1E8]/25" />
          </div>
          <span className="max-w-[200px] truncate text-[11px] font-medium text-[#64748B] dark:text-[#CBD5E1]">
            KDP Sales Reporting
          </span>
          <span className="w-8" aria-hidden="true" />
        </div>
      ) : (
        <div className="flex items-center justify-center py-1.5" aria-hidden="true">
          <span className="h-1.5 w-10 rounded-full bg-[#0B1222]/20 dark:bg-[#F5F1E8]/25" />
        </div>
      )}

      <div
        className={`relative w-full overflow-hidden bg-[#FBF9F5] dark:bg-[#EAE5DB] ${
          inLightbox ? 'h-[55vh] max-h-[620px]' : 'h-[280px] sm:h-[360px]'
        } ${
          item.frameType === 'tablet'
            ? 'rounded-xl border border-[#0B1222]/8 dark:border-[#FBF9F5]/10'
            : ''
        }`}
      >
        {showImage ? (
          <img
            src={item.imageUrl}
            alt={item.imageAlt}
            loading={inLightbox ? 'eager' : 'lazy'}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full bg-[#FBF9F5] dark:bg-[#EAE5DB] object-contain p-2 dark:brightness-[0.94] dark:contrast-[1.02]"
          />
        ) : (
          <DashboardPlaceholderVisual title={displayTitle} />
        )}
      </div>
    </div>
  );
}

export function ResultsSection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [scrollIndex, setScrollIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const items = siteConfig.results;
  const {t} = useLanguage();

  const scrollToSlide = (idx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(idx, items.length - 1));
    const slideEl = track.children[clamped] as HTMLElement | undefined;
    if (slideEl) {
      slideEl.scrollIntoView({behavior: 'smooth', block: 'nearest', inline: 'start'});
      setScrollIndex(clamped);
    }
  };

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const children = Array.from(track.children) as HTMLElement[];
    if (children.length === 0) return;
    const trackLeft = track.scrollLeft;
    let nearest = 0;
    let minDist = Infinity;
    children.forEach((child, idx) => {
      const dist = Math.abs(child.offsetLeft - track.offsetLeft - trackLeft);
      if (dist < minDist) {
        minDist = dist;
        nearest = idx;
      }
    });
    setScrollIndex(nearest);
  };

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length,
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, items.length]);

  const activeLightboxItem = lightboxIndex !== null ? items[lightboxIndex] : null;
  const activeLightboxText =
    lightboxIndex !== null ? t.results.items[lightboxIndex] : undefined;

  return (
    <section id="results" className="py-4 sm:py-6">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="border-t border-[#0B1222]/8 dark:border-[#FBF9F5]/10 py-16 sm:py-20">
          <motion.div
            initial={{opacity: 0, y: 24}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.85, ease: [0.22, 1, 0.36, 1]}}
            className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
          >
            <div className="max-w-2xl">
              <p className="text-sm font-medium tracking-wide text-[#9C7625] dark:text-[#D6B260]">
                {t.results.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#0B1222] dark:text-[#F5F1E8] [text-wrap:balance] sm:text-4xl">
                {t.results.heading}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1] sm:text-base">
              {t.results.subheading}
            </p>
          </motion.div>

          <motion.div
            initial={{opacity: 0, y: 28}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.15}}
            transition={{duration: 0.95, delay: 0.14, ease: [0.22, 1, 0.36, 1]}}
            className="figma-card mt-10 overflow-hidden rounded-2xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0B1222]/8 dark:border-[#FBF9F5]/10 bg-[#F5F1E8] dark:bg-[#0B1424] px-5 py-4 sm:px-7">
              <div className="flex items-center gap-3">
                <span className="font-serif text-base font-semibold text-[#0B1222] dark:text-[#F5F1E8] sm:text-lg">
                  {t.results.barTitle}
                </span>
                <span aria-hidden="true" className="text-[#9C7625] dark:text-[#D6B260]">
                  ·
                </span>
                <span className="text-xs font-medium text-[#475569] dark:text-[#CBD5E1] tabular-nums">
                  {String(scrollIndex + 1).padStart(2, '0')} /{' '}
                  {String(items.length).padStart(2, '0')}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollToSlide(scrollIndex - 1)}
                  disabled={scrollIndex === 0}
                  aria-label="Scroll to previous dashboard"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#0B1222]/12 bg-white text-[#0B1222] transition-colors hover:bg-[#FBF9F5] dark:border-[#FBF9F5]/16 dark:bg-[#111C31] dark:text-[#F5F1E8] dark:hover:bg-[#192845] disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C7625]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSlide(scrollIndex + 1)}
                  disabled={scrollIndex === items.length - 1}
                  aria-label="Scroll to next dashboard"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#0B1222]/12 bg-white text-[#0B1222] transition-colors hover:bg-[#FBF9F5] dark:border-[#FBF9F5]/16 dark:bg-[#111C31] dark:text-[#F5F1E8] dark:hover:bg-[#192845] disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C7625]"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              ref={trackRef}
              onScroll={handleTrackScroll}
              tabIndex={0}
              aria-label="Scrollable Amazon sales dashboard gallery"
              className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth p-5 sm:p-8 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#9C7625]"
            >
              {items.map((item, idx) => {
                const localized = t.results.items[idx];
                const displayTitle = localized?.title ?? item.title;
                const displayCaption = localized?.caption ?? item.caption;

                return (
                  <figure
                    key={item.id}
                    className="w-[88%] shrink-0 snap-start sm:w-[72%] lg:w-[58%]"
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      aria-label={displayTitle}
                      className="group block w-full rounded-2xl text-start transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9C7625]"
                    >
                      <ScreenshotFrame item={item} displayTitle={displayTitle} />
                      <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#9C7625] dark:text-[#D6B260] transition-colors group-hover:text-[#0B1222] dark:group-hover:text-[#F5F1E8]">
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.results.openFullView}</span>
                      </span>
                    </button>

                    <figcaption className="mt-2">
                      <h3 className="font-serif text-lg font-semibold text-[#0B1222] dark:text-[#F5F1E8]">
                        {displayTitle}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                        {displayCaption}
                      </p>
                    </figcaption>
                  </figure>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#0B1222]/8 dark:border-[#FBF9F5]/10 bg-[#FBF9F5] dark:bg-[#0B1424] px-5 py-3.5 sm:px-7">
              <div className="flex flex-wrap items-center gap-2">
                {items.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSlide(idx)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C7625] ${
                      scrollIndex === idx
                        ? 'bg-[#0B1222] text-[#FBF9F5] dark:bg-[#D6B260] dark:text-[#0B1222]'
                        : 'text-[#475569] hover:bg-[#0B1222]/8 hover:text-[#0B1222] dark:text-[#CBD5E1] dark:hover:bg-[#FBF9F5]/10 dark:hover:text-[#F5F1E8]'
                    }`}
                  >
                    {t.results.dashboardTabPrefix} {String(idx + 1).padStart(2, '0')}
                  </button>
                ))}
              </div>
              <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">{t.results.scrollHint}</p>
            </div>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {activeLightboxItem && lightboxIndex !== null && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.18}}
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxText?.title ?? activeLightboxItem.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#080E1A]/85 p-4 backdrop-blur-xs sm:p-8"
            onClick={() => setLightboxIndex(null)}
          >
            <motion.div
              initial={{opacity: 0, scale: 0.97}}
              animate={{opacity: 1, scale: 1}}
              exit={{opacity: 0, scale: 0.97}}
              transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
              className="relative w-full max-w-4xl rounded-2xl border border-[#FBF9F5]/15 bg-[#FBF9F5] dark:bg-[#0E1729] dark:border-[#D6B260]/25 p-5 shadow-2xl sm:p-7"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#9C7625] dark:text-[#D6B260] tabular-nums">
                    {t.results.screenshotCounterPrefix} {lightboxIndex + 1} {t.results.ofWord}{' '}
                    {items.length}
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-semibold text-[#0B1222] dark:text-[#F5F1E8] sm:text-2xl">
                    {activeLightboxText?.title ?? activeLightboxItem.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close lightbox"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#0B1222]/15 bg-white text-[#0B1222] transition-colors hover:bg-[#0B1222] hover:text-white dark:border-[#FBF9F5]/16 dark:bg-[#131F35] dark:text-[#F5F1E8] dark:hover:bg-[#D6B260] dark:hover:text-[#0B1222] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C7625]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <ScreenshotFrame
                item={activeLightboxItem}
                displayTitle={activeLightboxText?.title ?? activeLightboxItem.title}
                inLightbox
              />

              <div className="mt-5 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <p className="text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                  {activeLightboxText?.caption ?? activeLightboxItem.caption}
                </p>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex - 1 + items.length) % items.length)
                    }
                    aria-label="Previous screenshot"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#0B1222]/15 bg-white text-[#0B1222] transition-colors hover:bg-[#F5F1E8] dark:border-[#FBF9F5]/16 dark:bg-[#131F35] dark:text-[#F5F1E8] dark:hover:bg-[#1B2C4A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C7625]"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % items.length)}
                    aria-label="Next screenshot"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#0B1222]/15 bg-white text-[#0B1222] transition-colors hover:bg-[#F5F1E8] dark:border-[#FBF9F5]/16 dark:bg-[#131F35] dark:text-[#F5F1E8] dark:hover:bg-[#1B2C4A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C7625]"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
