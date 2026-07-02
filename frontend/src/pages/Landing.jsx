import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import Header from "./Header";
import Hero from "./Hero";
import { AboutSection, TrustSection, BrandsSection, PartnershipSection, InvestmentSection } from "./Sections";
import { WhyChooseSection, JourneySection, GoogleReviewsSection, FloatingDock } from "./Part2Sections";
import { ProjectsSection, FounderSection } from "./Part3Sections";
import { MediaSection, TestimonialsSection } from "./GalleryMedia";
import { FaqSection, ContactSection, Footer } from "./ContactFooter";
import { EnquiryProvider, useEnquiry } from "./EnquiryModal";
import Analytics from "./Analytics";
import { COMPANY } from "./data";

function LandingInner() {
  const { openEnquiry } = useEnquiry();
  const [activeVideo, setActiveVideo] = useState(null);
  const [heroVideoOpen, setHeroVideoOpen] = useState(false);

  useEffect(() => { document.title = `${COMPANY.name} — ${COMPANY.tagline}`; }, []);

  const openWith = (label) => () => openEnquiry(label);

  const openBrandVideo = (videoId) => {
    setActiveVideo({ id: videoId, title: "Brand Video", type: "Brand" });
  };

  return (
    <div className="relative bg-white text-[#0A192F] font-sans" data-testid="landing-page">
      <Analytics />
      <Header onCtaClick={openWith("header")} />

      <main>
        <Hero onCtaClick={openWith("hero")} onWatchClick={() => setHeroVideoOpen(true)} />
        <AboutSection />
        <TrustSection />
        <WhyChooseSection onCtaClick={openWith("why-choose")} />
        <BrandsSection onCtaClick={openWith("brands")} onWatchVideo={openBrandVideo} />
        <PartnershipSection onCtaClick={openWith("partnership")} />
        <InvestmentSection onCtaClick={openWith("investment")} />
        <JourneySection />
        <ProjectsSection onCtaClick={openWith("projects")} />
        <FounderSection onCtaClick={openWith("founder")} />
        <MediaSection activeVideo={activeVideo} setActiveVideo={setActiveVideo} />
        <TestimonialsSection />
        <GoogleReviewsSection />
        <FaqSection />
        <ContactSection />
      </main>

      <Footer />
      <FloatingDock onEnquiry={openWith("floating-dock")} />

      {/* Hero corporate video modal */}
      <AnimatePresence>
        {heroVideoOpen && (
          <motion.div
            className="fixed inset-0 z-[80] bg-[#0A192F]/85 backdrop-blur-md grid place-items-center p-4"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setHeroVideoOpen(false)}
            data-testid="hero-video-modal"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl aspect-video rounded-3xl overflow-hidden glass-dark"
            >
              <iframe
                title="Corporate Video"
                src={COMPANY.corporateVideo + "?autoplay=1&rel=0"}
                allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
              <button
                onClick={() => setHeroVideoOpen(false)}
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white text-[#0A192F] grid place-items-center"
                data-testid="hero-video-close"
              >
                <X className="w-5 h-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Landing() {
  return (
    <EnquiryProvider>
      <LandingInner />
    </EnquiryProvider>
  );
}
