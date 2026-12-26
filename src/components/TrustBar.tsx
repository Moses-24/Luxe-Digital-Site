import {useEffect, useRef, useState} from 'react';
import {motion, useInView, useReducedMotion} from 'motion/react';
import {siteConfig, type ProofStat} from '../config/siteConfig';
import {useLanguage} from '../context/LanguageContext';

function AnimatedCounter({stat}: {stat: ProofStat}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, {once: true, amount: 0.4});
  const shouldReduceMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(stat.value);

  useEffect(() => {
    if (!inView || shouldReduceMotion) {
      setDisplayValue(stat.value);
      return;
    }

    let frameId = 0;
    const durationMs = 1800;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.max(1, Math.round(eased * stat.value)));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(stat.value);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, shouldReduceMotion, stat.value]);

  return (
    <span ref={ref} dir="ltr" className="inline-block tabular-nums">
      {stat.prefix}
      {displayValue}
      {stat.suffix}
    </span>
  );
}

export function TrustBar() {
  const {t} = useLanguage();
  const labels = [t.hero.statAuthorsLabel, t.hero.statSalesLabel, t.hero.statExpLabel];

  return (
    <section aria-label="Agency track record" className="py-4 sm:py-6">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{opacity: 0, y: 26}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.18}}
          transition={{duration: 0.9, ease: [0.22, 1, 0.36, 1]}}
          className="figma-card-dark rounded-2xl px-6 py-8 text-[#FBF9F5] sm:px-10 sm:py-10"
        >
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-sm">
              <p className="text-xs font-medium tracking-widest uppercase text-[#D6B260]">
                {t.trustBar.eyebrow}
              </p>
              <h2 className="mt-2 font-serif text-xl font-medium text-[#FBF9F5] sm:text-2xl">
                {t.trustBar.heading}
              </h2>
            </div>

            <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-3 lg:w-auto lg:gap-12">
              {siteConfig.proofStats.map((stat, idx) => (
                <div
                  key={stat.id}
                  className="border-t border-[#FBF9F5]/12 pt-4 sm:border-t-0 sm:border-s sm:ps-6 sm:pt-0 first:border-s-0 first:ps-0"
                >
                  <div className="font-serif text-3xl font-semibold tracking-tight text-[#D6B260] sm:text-4xl">
                    <AnimatedCounter stat={stat} />
                  </div>
                  <p className="mt-1 text-sm font-medium text-[#FBF9F5]/85">
                    {labels[idx] ?? stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
