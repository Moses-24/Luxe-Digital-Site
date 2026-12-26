import {ArrowUpRight} from 'lucide-react';
import {motion} from 'motion/react';
import {siteConfig} from '../config/siteConfig';
import {useLanguage} from '../context/LanguageContext';

export function ServicesSection() {
  const {t} = useLanguage();

  return (
    <section id="services" className="py-16 sm:py-22">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{opacity: 0, y: 24}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.2}}
          transition={{duration: 0.85, ease: [0.22, 1, 0.36, 1]}}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-medium tracking-wide text-[#9C7625] dark:text-[#D6B260]">
              {t.services.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#0B1222] dark:text-[#F5F1E8] [text-wrap:balance] sm:text-4xl">
              {t.services.heading}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1] sm:text-base">
            {t.services.subheading}
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {siteConfig.services.map((service, index) => {
            const isFeatured = Boolean(service.featured);
            const localized = t.services.items[index];
            return (
              <motion.article
                key={service.number}
                initial={{opacity: 0, y: 28}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.14}}
                transition={{
                  duration: 0.9,
                  delay: 0.08 + index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group flex flex-col justify-between rounded-2xl p-7 transition-all duration-200 hover:-translate-y-0.5 ${
                  isFeatured
                    ? 'figma-card-dark text-[#FBF9F5] lg:col-span-3'
                    : 'figma-card text-[#0B1222] dark:text-[#F5F1E8] hover:border-[#C59B43]/50 md:col-span-1 lg:col-span-3'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-serif text-sm font-semibold tabular-nums ${
                        isFeatured ? 'text-[#D6B260]' : 'text-[#9C7625] dark:text-[#D6B260]'
                      }`}
                    >
                      {service.number}.
                    </span>
                    <ArrowUpRight
                      className={`h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                        isFeatured
                          ? 'text-[#D6B260]/75'
                          : 'text-[#0B1222]/35 dark:text-[#F5F1E8]/40 group-hover:text-[#9C7625] dark:group-hover:text-[#D6B260]'
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  <h3
                    className={`mt-4 font-serif text-2xl font-semibold tracking-tight ${
                      isFeatured ? 'text-[#FBF9F5]' : 'text-[#0B1222] dark:text-[#F5F1E8]'
                    }`}
                  >
                    {localized?.title ?? service.title}
                  </h3>

                  <p
                    className={`mt-3 text-sm leading-relaxed sm:text-base ${
                      isFeatured ? 'text-[#FBF9F5]/80' : 'text-[#475569] dark:text-[#CBD5E1]'
                    }`}
                  >
                    {localized?.description ?? service.description}
                  </p>
                </div>

                <ul
                  className={`mt-6 space-y-2 border-t pt-5 text-sm ${
                    isFeatured
                      ? 'border-[#FBF9F5]/12 text-[#FBF9F5]/85'
                      : 'border-[#0B1222]/8 dark:border-[#FBF9F5]/10 text-[#334155] dark:text-[#E2E8F0]'
                  }`}
                >
                  {(localized?.deliverables ?? service.deliverables).map((item) => (
                    <li key={item} className="flex items-baseline gap-2.5">
                      <span
                        className={`text-xs ${
                          isFeatured ? 'text-[#D6B260]' : 'text-[#9C7625] dark:text-[#D6B260]'
                        }`}
                        aria-hidden="true"
                      >
                        /
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
