import {MessageCircle} from 'lucide-react';
import {siteConfig} from '../config/siteConfig';
import {useLanguage} from '../context/LanguageContext';

export function FloatingWhatsApp() {
  const {t} = useLanguage();
  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumberPlaceholder}?text=${encodeURIComponent(
    t.whatsapp.prefillMessage,
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.whatsapp.ariaLabel}
      className="fixed bottom-4 end-4 z-30 inline-flex h-12 items-center gap-2 rounded-full border border-[#D6B260]/50 bg-[#0B1222] px-4 text-sm font-medium text-[#FBF9F5] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#142038] dark:border-[#D6B260]/65 dark:bg-[#13203B] dark:hover:bg-[#1A2B4D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C7625] sm:bottom-6 sm:end-6"
    >
      <MessageCircle className="h-4 w-4 text-[#D6B260]" aria-hidden="true" />
      <span className="hidden sm:inline whitespace-nowrap">{t.whatsapp.buttonLabel}</span>
    </a>
  );
}
