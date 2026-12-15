import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ConfidenceBand } from "@/components/ConfidenceBand";
import { RegionalOverview } from "@/components/RegionalOverview";
import { ServiceSection } from "@/components/ServiceSection";
import { Differentials } from "@/components/Differentials";
import { FaqSection } from "@/components/FaqSection";
import { ContactCTA } from "@/components/ContactCTA";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export default function HomePage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-inkBody">
      <Navbar />
      <main id="conteudo-principal" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <ConfidenceBand />
        <RegionalOverview />
        <ServiceSection />
        <Differentials />
        <FaqSection />
        <ContactCTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
