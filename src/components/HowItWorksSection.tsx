import {ArrowRight} from 'lucide-react';
import {motion} from 'motion/react';
import {siteConfig} from '../config/siteConfig';
import {useRouter} from '../context/RouterContext';
import {useLanguage} from '../context/LanguageContext';

export function HowItWorksSection() {
  const {navigate} = useRouter();
  const {t} = useLanguage();

  return (
    <section id="how-it-works" className="py-4 sm:py-6">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="border-t border-[#0B1222]/8 dark:border-[#FBF9F5]/10 py-11 sm:py-20">
          <motion.div
            initial={{opacity: 0, y: 24}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.85, ease: [0.22, 1, 0.36, 1]}}
            className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
          >
            <div className="max-w-xl">
              <p className="text-sm font-medium tracking-wide text-[#9C7625] dark:text-[#D6B260]">
                {t.howItWorks.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#0B1222] dark:text-[#F5F1E8] [text-wrap:balance] sm:text-4xl">
                {t.howItWorks.heading}
              </h2>
            </div>

            <a
              href={siteConfig.ctas.externalBookingUrl || siteConfig.ctas.bookingRoute}
              onClick={(e) => {
                if (!siteConfig.ctas.externalBookingUrl) {
                  e.preventDefault();
                  navigate(siteConfig.ctas.bookingRoute);
                }
              }}
              className="inline-flex min-h-11 items-center gap-2 self-start rounded-xl border border-[#0B1222]/14 bg-white px-5 py-2.5 text-sm font-medium text-[#0B1222] shadow-2xs transition-colors hover:border-[#0B1222]/30 hover:bg-[#F5F1E8]/60 dark:border-[#FBF9F5]/16 dark:bg-[#0E1729] dark:text-[#F5F1E8] dark:hover:border-[#D6B260]/50 dark:hover:bg-[#15223B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C7625]"
            >
              <span>{t.howItWorks.cta}</span>
              <ArrowRight className="h-4 w-4 text-[#9C7625] dark:text-[#D6B260]" aria-hidden="true" />
            </a>
          </motion.div>

          <ol className="relative mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.processSteps.map((item, index) => {
              const localized = t.howItWorks.steps[index];
              return (
                <motion.li
                  key={item.step}
                  initial={{opacity: 0, y: 28}}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={{once: true, amount: 0.14}}
                  transition={{
                    duration: 0.9,
                    delay: 0.1 + index * 0.14,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="figma-card flex flex-col justify-between rounded-2xl p-7"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-[#0B1222]/8 dark:border-[#FBF9F5]/10 pb-4">
                      <span className="font-serif text-2xl font-semibold text-[#9C7625] dark:text-[#D6B260] tabular-nums">
                        {item.step}
                      </span>
                      <span className="text-xs font-medium tracking-wide text-[#64748B] dark:text-[#94A3B8]">
                        {t.howItWorks.phaseLabel} {index + 1} {t.howItWorks.ofFour}
                      </span>
                    </div>
                    <h3 className="mt-5 font-serif text-xl font-semibold text-[#0B1222] dark:text-[#F5F1E8]">
                      {localized?.title ?? item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                      {localized?.description ?? item.description}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
