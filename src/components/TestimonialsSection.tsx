import {useState} from 'react';
import {ChevronLeft, ChevronRight} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useLanguage} from '../context/LanguageContext';

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const {t} = useLanguage();
  const items = t.testimonials.items;
  const active = items[current] ?? items[0];

  const prevSlide = () => setCurrent((c) => (c - 1 + items.length) % items.length);
  const nextSlide = () => setCurrent((c) => (c + 1) % items.length);

  return (
    <section
      id="testimonials"
      aria-label="Author testimonials carousel"
      className="py-4 sm:py-6"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="border-t border-[#0B1222]/8 dark:border-[#FBF9F5]/10 py-11 sm:py-20">
          <div className="mx-auto max-w-4xl">
            <motion.div
              initial={{opacity: 0, y: 24}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.2}}
              transition={{duration: 0.85, ease: [0.22, 1, 0.36, 1]}}
              className="text-center"
            >
              <p className="text-sm font-medium tracking-wide text-[#9C7625] dark:text-[#D6B260]">
                {t.testimonials.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#0B1222] dark:text-[#F5F1E8] [text-wrap:balance] sm:text-4xl">
                {t.testimonials.heading}
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                {t.testimonials.note}
              </p>
            </motion.div>

            <motion.div
              initial={{opacity: 0, y: 28}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.15}}
              transition={{duration: 0.95, delay: 0.14, ease: [0.22, 1, 0.36, 1]}}
              className="figma-card mt-10 rounded-2xl p-7 sm:p-11"
            >
              <div className="flex items-center justify-between border-b border-[#0B1222]/8 dark:border-[#FBF9F5]/10 pb-4">
                <span className="text-xs font-semibold tracking-wider uppercase text-[#9C7625] dark:text-[#D6B260]">
                  {active.label}
                </span>
                <span className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8] tabular-nums">
                  {current + 1} / {items.length}
                </span>
              </div>

              <div className="relative min-h-[180px] py-6 sm:min-h-[160px]">
                <span
                  aria-hidden="true"
                  className="mb-1 block font-serif text-5xl leading-none text-[#C59B43]/55 select-none"
                >
                  &ldquo;
                </span>
                <AnimatePresence mode="wait">
                  <motion.blockquote
                    key={`${current}-${active.label}`}
                    initial={{opacity: 0, y: 8}}
                    animate={{opacity: 1, y: 0}}
                    exit={{opacity: 0, y: -8}}
                    transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
                    className="flex flex-col justify-between"
                  >
                    <p className="font-serif text-xl leading-relaxed text-[#0B1222] dark:text-[#F5F1E8] sm:text-2xl">
                      {active.quote}
                    </p>

                    <footer className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#475569] dark:text-[#CBD5E1]">
                      <span className="font-semibold text-[#0B1222] dark:text-[#F5F1E8]">
                        {active.author}
                      </span>
                      <span aria-hidden="true" className="text-[#9C7625] dark:text-[#D6B260]">
                        ·
                      </span>
                      <span>{active.bookNote}</span>
                    </footer>
                  </motion.blockquote>
                </AnimatePresence>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#0B1222]/8 dark:border-[#FBF9F5]/10 pt-5">
                <div className="flex items-center gap-2" role="tablist" aria-label="Select testimonial">
                  {items.map((item, idx) => (
                    <button
                      key={item.label}
                      type="button"
                      role="tab"
                      aria-selected={idx === current}
                      aria-label={item.label}
                      onClick={() => setCurrent(idx)}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C7625]"
                    >
                      <span
                        className={`block h-2 rounded-full transition-all duration-200 ${
                          idx === current
                            ? 'w-6 bg-[#0B1222] dark:bg-[#D6B260]'
                            : 'w-2 bg-[#0B1222]/25 dark:bg-[#FBF9F5]/25'
                        }`}
                      />
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous testimonial"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#0B1222]/14 bg-[#FBF9F5] text-[#0B1222] transition-colors hover:bg-[#F5F1E8] dark:border-[#FBF9F5]/16 dark:bg-[#131F35] dark:text-[#F5F1E8] dark:hover:bg-[#1B2C4A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C7625]"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next testimonial"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#0B1222]/14 bg-[#FBF9F5] text-[#0B1222] transition-colors hover:bg-[#F5F1E8] dark:border-[#FBF9F5]/16 dark:bg-[#131F35] dark:text-[#F5F1E8] dark:hover:bg-[#1B2C4A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C7625]"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
