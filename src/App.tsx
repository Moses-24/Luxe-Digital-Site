import {MotionConfig} from 'motion/react';
import {RouterProvider, useRouter} from './context/RouterContext';
import {LanguageProvider, useLanguage} from './context/LanguageContext';
import {ThemeProvider} from './context/ThemeContext';
import {Navbar} from './components/Navbar';
import {Hero} from './components/Hero';
import {TrustBar} from './components/TrustBar';
import {ServicesSection} from './components/ServicesSection';
import {HowItWorksSection} from './components/HowItWorksSection';
import {ResultsSection} from './components/ResultsSection';
import {TeamSection} from './components/TeamSection';
import {TestimonialsSection} from './components/TestimonialsSection';
import {FaqSection} from './components/FaqSection';
import {FinalCtaBanner} from './components/FinalCtaBanner';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';
import {FloatingWhatsApp} from './components/FloatingWhatsApp';
import {AboutPage} from './pages/AboutPage';
import {ServicesPage} from './pages/ServicesPage';
import {ContactPage} from './pages/ContactPage';
import {BookingPage} from './pages/BookingPage';

function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesSection limit={4} showViewAllCta />
      <HowItWorksSection />
      <ResultsSection />
      <TeamSection />
      <TestimonialsSection />
      <FaqSection />
      <FinalCtaBanner />
      <ContactSection />
    </>
  );
}

function AppShell() {
  const {route} = useRouter();
  const {t} = useLanguage();

  const renderPage = () => {
    switch (route) {
      case '/about':
        return <AboutPage />;
      case '/services':
        return <ServicesPage />;
      case '/contact':
        return <ContactPage />;
      case '/booking':
        return <BookingPage />;
      case '/':
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen figma-canvas text-[#0B1222] dark:text-[#F5F1E8] transition-colors duration-300">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#0B1222] focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-[#FBF9F5] dark:focus:bg-[#D6B260] dark:focus:text-[#0B1222]"
      >
        {t.nav.skipToContent}
      </a>

      <Navbar />

      <main id="main-content">{renderPage()}</main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <LanguageProvider>
          <RouterProvider>
            <AppShell />
          </RouterProvider>
        </LanguageProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
