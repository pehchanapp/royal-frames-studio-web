import { useEffect, useState } from 'react';
import { AboutStudio } from './components/AboutStudio';
import { BookingModal } from './components/BookingModal';
import { ContactSection } from './components/ContactSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { HeroSlider } from './components/HeroSlider';
import { ImpactCounters } from './components/ImpactCounters';
import { LegalModal, type LegalDocType } from './components/LegalModal';
import { Navbar } from './components/Navbar';
import { PortfolioGallery } from './components/PortfolioGallery';
import { ReviewsCarousel } from './components/ReviewsCarousel';
import { ServicesShowcase } from './components/ServicesShowcase';

/**
 * Royal Candid — Luxury Wedding & Editorial Photography Studio Web Application.
 */
export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [presetCategory, setPresetCategory] = useState<string | undefined>(undefined);
  const [lastSubmittedAt, setLastSubmittedAt] = useState<number | null>(null);
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);

  // Sync Tailwind v4 `.dark` class on <html> cleanly whenever theme toggles
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  const handleScrollToContact = (category?: string) => {
    if (category) {
      setPresetCategory(category);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      setBookingModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4EE] text-[#18181B] dark:bg-[#0B0B0D] dark:text-[#F8F7F4] transition-colors duration-200">
      <Navbar
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onOpenBooking={handleScrollToContact}
      />

      <main className="flex-1">
        <HeroSlider onOpenBooking={handleScrollToContact} />
        <ImpactCounters />
        <PortfolioGallery onBookSimilar={handleScrollToContact} />
        <ServicesShowcase onRequestPricing={handleScrollToContact} />
        <AboutStudio onOpenBooking={handleScrollToContact} />
        <ReviewsCarousel />
        <ContactSection
          presetCategory={presetCategory}
          lastSubmittedAt={lastSubmittedAt}
          onSubmissionRecorded={setLastSubmittedAt}
        />
      </main>

      <Footer onOpenLegal={setLegalDoc} />
      <FloatingWhatsApp />

      <BookingModal
        isOpen={bookingModalOpen}
        presetCategory={presetCategory}
        lastSubmittedAt={lastSubmittedAt}
        onSubmissionRecorded={setLastSubmittedAt}
        onClose={() => setBookingModalOpen(false)}
      />

      <LegalModal docType={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}
