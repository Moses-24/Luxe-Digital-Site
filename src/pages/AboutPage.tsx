import {ArrowRight} from 'lucide-react';
import {motion} from 'motion/react';
import {siteConfig} from '../config/siteConfig';
import {useRouter} from '../context/RouterContext';
import {useLanguage} from '../context/LanguageContext';
import {TrustBar} from '../components/TrustBar';
import {TeamSection} from '../components/TeamSection';
import {TestimonialsSection} from '../components/TestimonialsSection';
import {FinalCtaBanner} from '../components/FinalCtaBanner';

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

export function AboutPage() {
  const {navigate} = useRouter();
  const {t} = useLanguage();

  return (
    <>
      {/* Section 1: Company Opening + Signature 4+ Years Existence Anchor */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            <motion.div
              initial={{opacity: 0, y: 24}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.85, ease: [0.22, 1, 0.36, 1]}}
              className="flex flex-col justify-center lg:col-span-7"
            >
              <p className="text-sm font-medium tracking-wide text-[#9C7625] dark:text-[#D6B260]">
                {t.aboutPage.eyebrow}
              </p>
              <h1
                className="mt-3 font-serif font-semibold tracking-tight text-[#0B1222] dark:text-[#F5F1E8] [text-wrap:balance]"
                style={{fontSize: 'clamp(2.2rem, 4.1vw, 3.5rem)', lineHeight: 1.08}}
              >
                {renderHighlightedHeadline(t.aboutPage.headline, t.aboutPage.headlineHighlight)}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#475569] dark:text-[#CBD5E1] sm:text-lg">
                {t.aboutPage.intro}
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
                  className="group inline-flex min-h-12 items-center gap-2.5 rounded-xl bg-[#0B1222] px-6 py-3.5 text-sm font-medium text-[#FBF9F5] shadow-sm transition-colors duration-200 hover:bg-[#142038] dark:bg-[#D6B260] dark:text-[#0B1222] dark:hover:bg-[#e1c279] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C7625]"
                >
                  <span>{t.nav.bookCallFull}</span>
                  <ArrowRight
                    className="h-4 w-4 text-[#D6B260] dark:text-[#0B1222] transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/services');
                  }}
                  className="inline-flex min-h-12 items-center rounded-xl border border-[#0B1222]/14 bg-white px-6 py-3.5 text-sm font-medium text-[#0B1222] shadow-2xs transition-colors duration-200 hover:border-[#0B1222]/30 hover:bg-[#F5F1E8]/70 dark:border-[#FBF9F5]/16 dark:bg-[#0E1729] dark:text-[#F5F1E8] dark:hover:border-[#D6B260]/50 dark:hover:bg-[#15223B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C7625]"
                >
                  {t.aboutPage.exploreServices}
                </a>
              </div>
            </motion.div>

            <motion.aside
              initial={{opacity: 0, y: 26}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.95, delay: 0.16, ease: [0.22, 1, 0.36, 1]}}
              className="lg:col-span-5"
            >
              <div className="figma-card-dark flex h-full flex-col justify-between rounded-2xl p-7 text-[#FBF9F5] sm:p-9">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-semibold tracking-wider uppercase text-[#D6B260]">
                    {t.aboutPage.yearsEyebrow}
                  </span>
                  <span className="block h-9 w-24 overflow-hidden rounded-lg bg-[#FBF9F5]">
                    <img
                      src={siteConfig.brand.logoUrl}
                      alt={siteConfig.brand.logoAlt}
                      className="h-full w-full object-cover object-center scale-[1.32] mix-blend-multiply"
                    />
                  </span>
                </div>

                <div className="my-8">
                  <p
                    dir="ltr"
                    className="font-serif text-5xl font-semibold tracking-tight text-[#D6B260] tabular-nums sm:text-6xl"
                  >
                    {t.aboutPage.yearsValue}
                  </p>
                  <h2 className="mt-3 font-serif text-xl font-semibold text-[#FBF9F5] sm:text-2xl">
                    {t.aboutPage.yearsTitle}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#FBF9F5]/80 sm:text-base">
                    {t.aboutPage.yearsSummary}
                  </p>
                </div>

                <div className="border-t border-[#FBF9F5]/14 pt-5">
                  <p className="text-xs font-medium tracking-wide text-[#FBF9F5]/75">
                    {t.aboutPage.yearsFooterNote}
                  </p>
                </div>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>

      {/* Section 2: Years We Have Existed: 4-Chapter Evolution */}
      <section className="py-4 sm:py-6">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="border-t border-[#0B1222]/8 dark:border-[#FBF9F5]/10 py-14 sm:py-18">
            <motion.div
              initial={{opacity: 0, y: 24}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.2}}
              transition={{duration: 0.85, ease: [0.22, 1, 0.36, 1]}}
              className="max-w-2xl"
            >
              <p className="text-sm font-medium tracking-wide text-[#9C7625] dark:text-[#D6B260]">
                {t.aboutPage.journeyEyebrow}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#0B1222] dark:text-[#F5F1E8] [text-wrap:balance] sm:text-4xl">
                {t.aboutPage.journeyHeading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1] sm:text-base">
                {t.aboutPage.journeySubheading}
              </p>
            </motion.div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {t.aboutPage.journeySteps.map((step, idx) => (
                <motion.article
                  key={step.year}
                  initial={{opacity: 0, y: 26}}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={{once: true, amount: 0.15}}
                  transition={{
                    duration: 0.9,
                    delay: 0.1 + idx * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="figma-card flex flex-col justify-between rounded-2xl p-6 sm:p-7"
                >
                  <div>
                    <p className="font-serif text-lg font-semibold text-[#9C7625] dark:text-[#D6B260] tabular-nums">
                      {step.year}
                    </p>
                    <h3 className="mt-3 font-serif text-xl font-semibold text-[#0B1222] dark:text-[#F5F1E8]">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                      {step.description}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Proof Stats Dark Band */}
      <TrustBar />

      {/* Section 4: What We Do & Who We Do It For (Editorial Contrast Spread) */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            {/* What We Do */}
            <motion.div
              initial={{opacity: 0, y: 26}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.15}}
              transition={{duration: 0.9, ease: [0.22, 1, 0.36, 1]}}
              className="figma-card flex flex-col rounded-2xl p-7 sm:p-10 lg:col-span-6"
            >
              <p className="text-sm font-medium tracking-wide text-[#9C7625] dark:text-[#D6B260]">
                {t.aboutPage.whatWeDoEyebrow}
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-[#0B1222] dark:text-[#F5F1E8] [text-wrap:balance] sm:text-3xl">
                {t.aboutPage.whatWeDoHeading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1] sm:text-base">
                {t.aboutPage.whatWeDoIntro}
              </p>

              <div className="mt-8 divide-y divide-[#0B1222]/8 border-t border-[#0B1222]/8 dark:divide-[#FBF9F5]/10 dark:border-[#FBF9F5]/10">
                {t.aboutPage.whatWeDoItems.map((item, idx) => (
                  <div key={item.title} className="py-5 first:pt-6 last:pb-0">
                    <div className="flex items-baseline gap-3">
                      <span className="font-serif text-sm font-semibold text-[#9C7625] dark:text-[#D6B260] tabular-nums">
                        0{idx + 1}.
                      </span>
                      <h3 className="font-serif text-lg font-semibold text-[#0B1222] dark:text-[#F5F1E8]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-2 ps-8 text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Who We Do It For */}
            <motion.div
              initial={{opacity: 0, y: 28}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.15}}
              transition={{duration: 0.95, delay: 0.14, ease: [0.22, 1, 0.36, 1]}}
              className="figma-card-dark flex flex-col rounded-2xl p-7 text-[#FBF9F5] sm:p-10 lg:col-span-6"
            >
              <p className="text-sm font-medium tracking-wide text-[#D6B260]">
                {t.aboutPage.whoForEyebrow}
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-[#FBF9F5] [text-wrap:balance] sm:text-3xl">
                {t.aboutPage.whoForHeading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#FBF9F5]/80 sm:text-base">
                {t.aboutPage.whoForIntro}
              </p>

              <div className="mt-8 divide-y divide-[#FBF9F5]/12 border-t border-[#FBF9F5]/12">
                {t.aboutPage.whoForItems.map((item, idx) => (
                  <div key={item.title} className="py-5 first:pt-6 last:pb-0">
                    <div className="flex items-baseline gap-3">
                      <span className="font-serif text-sm font-semibold text-[#D6B260] tabular-nums">
                        0{idx + 1}.
                      </span>
                      <h3 className="font-serif text-lg font-semibold text-[#FBF9F5]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-2 ps-8 text-sm leading-relaxed text-[#FBF9F5]/80">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 5: The Faces of the Company (Mr Samson & Mr Moses) */}
      <TeamSection />

      {/* Section 6: Our Goals & Leadership Commitment */}
      <section className="py-4 sm:py-6">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="border-t border-[#0B1222]/8 dark:border-[#FBF9F5]/10 py-14 sm:py-18">
            <motion.div
              initial={{opacity: 0, y: 24}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.2}}
              transition={{duration: 0.85, ease: [0.22, 1, 0.36, 1]}}
              className="max-w-2xl"
            >
              <p className="text-sm font-medium tracking-wide text-[#9C7625] dark:text-[#D6B260]">
                {t.aboutPage.goalsEyebrow}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#0B1222] dark:text-[#F5F1E8] [text-wrap:balance] sm:text-4xl">
                {t.aboutPage.goalsHeading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1] sm:text-base">
                {t.aboutPage.goalsSubheading}
              </p>
            </motion.div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {t.aboutPage.pillars.map((pillar, idx) => (
                <motion.article
                  key={pillar.title}
                  initial={{opacity: 0, y: 26}}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={{once: true, amount: 0.15}}
                  transition={{
                    duration: 0.9,
                    delay: 0.1 + idx * 0.14,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="figma-card rounded-2xl p-7"
                >
                  <span className="font-serif text-sm font-semibold text-[#9C7625] dark:text-[#D6B260] tabular-nums">
                    0{idx + 1}.
                  </span>
                  <h3 className="mt-3 font-serif text-xl font-semibold text-[#0B1222] dark:text-[#F5F1E8]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                    {pillar.description}
                  </p>
                </motion.article>
              ))}
            </div>

            <motion.figure
              initial={{opacity: 0, y: 24}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.2}}
              transition={{duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1]}}
              className="figma-card mt-8 rounded-2xl p-7 sm:p-10"
            >
              <blockquote className="max-w-3xl font-serif text-xl leading-relaxed font-medium text-[#0B1222] dark:text-[#F5F1E8] sm:text-2xl">
                &ldquo;{t.aboutPage.leadershipQuote}&rdquo;
              </blockquote>
              <figcaption className="mt-4 text-sm font-medium text-[#9C7625] dark:text-[#D6B260]">
                {t.aboutPage.leadershipByline}
              </figcaption>
            </motion.figure>
          </div>
        </div>
      </section>

      {/* Section 7: Author Testimonials + Final Call To Action */}
      <TestimonialsSection />
      <FinalCtaBanner />
    </>
  );
}
