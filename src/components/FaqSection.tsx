import {useState} from 'react';
import {Plus, Minus} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useLanguage} from '../context/LanguageContext';

export function FaqSection() {
  const {t} = useLanguage();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIdx((current) => (current === idx ? null : idx));
  };

  return (
    <section id="faq" className="py-4 sm:py-6">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="border-t border-[#0B1222]/8 dark:border-[#FBF9F5]/10 py-11 sm:py-20">
          <div className="mx-auto max-w-4xl">
            <motion.div
              initial={{opacity: 0, y: 24}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.2}}
              transition={{duration: 0.85, ease: [0.22, 1, 0.36, 1]}}
              className="max-w-2xl"
            >
              <p className="text-sm font-medium tracking-wide text-[#9C7625] dark:text-[#D6B260]">
                {t.faq.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#0B1222] dark:text-[#F5F1E8] [text-wrap:balance] sm:text-4xl">
                {t.faq.heading}
              </h2>
            </motion.div>

            <motion.div
              initial={{opacity: 0, y: 28}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.14}}
              transition={{duration: 0.95, delay: 0.14, ease: [0.22, 1, 0.36, 1]}}
              className="figma-card mt-10 divide-y divide-[#0B1222]/8 dark:divide-[#FBF9F5]/10 rounded-2xl"
            >
              {t.faq.items.map((faq, idx) => {
                const isOpen = openIdx === idx;
                const panelId = `faq-panel-${idx}`;
                const buttonId = `faq-button-${idx}`;

                return (
                  <div key={idx} className="px-6 py-2 sm:px-8">
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggle(idx)}
                        className="flex min-h-14 w-full items-center justify-between gap-4 py-4 text-start font-serif text-lg font-semibold text-[#0B1222] dark:text-[#F5F1E8] transition-colors hover:text-[#9C7625] dark:hover:text-[#D6B260] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C7625] sm:text-xl"
                      >
                        <span>{faq.question}</span>
                        <span
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#0B1222]/12 bg-[#FBF9F5] text-[#0B1222] dark:border-[#FBF9F5]/16 dark:bg-[#131F35] dark:text-[#D6B260]"
                          aria-hidden="true"
                        >
                          {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                        </span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={{opacity: 0, height: 0}}
                          animate={{opacity: 1, height: 'auto'}}
                          exit={{opacity: 0, height: 0}}
                          transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 pe-10 text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1] sm:text-base">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
