import {ArrowRight} from 'lucide-react';
import {motion} from 'motion/react';
import {siteConfig} from '../config/siteConfig';
import {useRouter} from '../context/RouterContext';
import {useLanguage} from '../context/LanguageContext';

export function FinalCtaBanner() {
  const {navigate} = useRouter();
  const {t} = useLanguage();

  return (
    <section className="py-6 sm:py-8">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{opacity: 0, y: 26}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.18}}
          transition={{duration: 0.9, ease: [0.22, 1, 0.36, 1]}}
          className="figma-card-dark flex flex-col items-start justify-between gap-8 rounded-2xl p-8 text-[#FBF9F5] sm:p-12 lg:flex-row lg:items-center"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-medium tracking-wide text-[#D6B260]">
              {t.finalCta.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#FBF9F5] [text-wrap:balance] sm:text-4xl">
              {t.finalCta.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#FBF9F5]/80 sm:text-base">
              {t.finalCta.description}
            </p>
          </div>

          <a
            href={siteConfig.ctas.externalBookingUrl || siteConfig.ctas.bookingRoute}
            onClick={(e) => {
              if (!siteConfig.ctas.externalBookingUrl) {
                e.preventDefault();
                navigate(siteConfig.ctas.bookingRoute);
              }
            }}
            className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#D6B260] px-6 py-3.5 text-sm font-semibold text-[#0B1222] transition-colors duration-200 hover:bg-[#e1c279] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FBF9F5]"
          >
            <span>{t.nav.bookCallFull}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
