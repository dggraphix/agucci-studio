import { AboutSection } from "@/components/site/about-section";
import { ContactSection } from "@/components/site/contact-section";
import { EventBeautySection } from "@/components/site/event-beauty-section";
import { FinalCtaSection } from "@/components/site/final-cta-section";
import { Footer } from "@/components/site/footer";
import { GallerySection } from "@/components/site/gallery-section";
import { HeroSection } from "@/components/site/hero-section";
import { Navbar } from "@/components/site/navbar";
import { ServicesSection } from "@/components/site/services-section";
import { SignatureTreatmentsSection } from "@/components/site/signature-treatments-section";
import { TestimonialsSection } from "@/components/site/testimonials-section";

export function HomePage() {
  return (
    <div className="relative overflow-x-hidden">
      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <SignatureTreatmentsSection />
        <GallerySection />
        <TestimonialsSection />
        <EventBeautySection />
        <ContactSection />
        <FinalCtaSection />
      </main>
      <Footer />
    </div>
  );
}
