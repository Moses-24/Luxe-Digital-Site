import {ArrowRight} from 'lucide-react';
import {useRouter} from '../context/RouterContext';
import {useLanguage} from '../context/LanguageContext';
import {ServicesSection} from '../components/ServicesSection';
import {HowItWorksSection} from '../components/HowItWorksSection';
import {ResultsSection} from '../components/ResultsSection';
import {FaqSection} from '../components/FaqSection';
import {FinalCtaBanner} from '../components/FinalCtaBanner';

export function ServicesPage() {
  const {navigate} = useRouter();
  const {t} = useLanguage();

  return (
    <>
      <section className="pt-10 pb-4 sm:pt-14 sm:pb-6">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="figma-card-dark rounded-2xl p-8 text-[#FBF9F5] sm:p-12">
            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="text-sm font-medium tracking-wide text-[#D6B260]">
                  {t.services.pageEyebrow}
                </p>
                <h1
                  className="mt-3 font-serif font-semibold tracking-tight text-[#FBF9F5] [text-wrap:balance]"
                  style={{fontSize: 'clamp(2.1rem, 4vw, 3.4rem)', lineHeight: 1.1}}
                >
                  {t.services.pageHeading}
                </h1>
                <p className="mt-5 text-base leading-relaxed text-[#FBF9F5]/80 sm:text-lg">
                  {t.services.pageSubheading}
                </p>
              </div>

              <a
                href="/booking"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/booking');
                }}
                className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#D6B260] px-6 py-3.5 text-sm font-semibold text-[#0B1222] transition-colors hover:bg-[#e1c279] whitespace-nowrap shrink-0"
              >
                <span>{t.nav.bookCallFull}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <ServicesSection />
      <HowItWorksSection />
      <ResultsSection />
      <FaqSection />
      <FinalCtaBanner />
    </>
  );
}
