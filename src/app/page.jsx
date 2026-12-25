import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { FoldedThread } from "@/components/home/FoldedThread";
import { HeroSection } from "@/components/home/HeroSection";
import { WhoWeHelp } from "@/components/home/WhoWeHelp";
import { ServicesStory } from "@/components/home/ServicesStory";
import { WorkShowcase } from "@/components/home/WorkShowcase";
import { HowItWorks } from "@/components/home/HowItWorks";
import { StarterPlans } from "@/components/home/StarterPlans";
import { AboutSection } from "@/components/home/AboutSection";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { ContactSection } from "@/components/home/ContactSection";
import { HOMEPAGE_FAQS } from "@/data/content";
import { getCanonicalBaseUrl, isPlaceholderValue, siteConfig, } from "@/data/site";
function buildLocalBusinessJsonLd() {
    const baseUrl = getCanonicalBaseUrl();
    const payload = {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: siteConfig.brandName,
        description: siteConfig.description,
    };
    if (!isPlaceholderValue(baseUrl)) {
        payload.url = baseUrl;
    }
    if (!isPlaceholderValue(siteConfig.phoneDisplay)) {
        payload.telephone = siteConfig.phoneDisplay;
    }
    if (!isPlaceholderValue(siteConfig.email)) {
        payload.email = siteConfig.email;
    }
    if (!isPlaceholderValue(siteConfig.serviceArea)) {
        payload.areaServed = siteConfig.serviceArea;
    }
    const sameAs = [siteConfig.githubUrl, siteConfig.linkedinUrl].filter(Boolean);
    if (sameAs.length > 0) {
        payload.sameAs = sameAs;
    }
    return payload;
}
export default function HomePage() {
    const jsonLd = buildLocalBusinessJsonLd();
    return (<div className="relative flex min-h-screen flex-col bg-paper">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}/>
      <Navbar />
      <main className="relative flex-1 overflow-x-clip">
        <FoldedThread />
        <HeroSection />
        <WhoWeHelp />
        <ServicesStory />
        <WorkShowcase />
        <HowItWorks />
        <StarterPlans />
        <AboutSection />
        <FaqAccordion items={HOMEPAGE_FAQS}/>
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>);
}
