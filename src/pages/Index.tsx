import { useReveal } from "@/hooks/useReveal";
import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import SocialProof from "@/components/site/SocialProof";
import Reviews from "@/components/site/Reviews";
import Services from "@/components/site/Services";
import UrgencyBand from "@/components/site/UrgencyBand";
import Process from "@/components/site/Process";
import Works from "@/components/site/Works";
import Contact from "@/components/site/Contact";
import FinalCTA from "@/components/site/FinalCTA";
import Footer from "@/components/site/Footer";
import FloatingWhatsApp from "@/components/site/FloatingWhatsApp";

const Index = () => {
  const ref = useReveal();
  return (
    <div ref={ref} className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <SocialProof />
        <Reviews />
        <Services />
        <UrgencyBand />
        <Process />
        <Works />
        <Contact />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default Index;
