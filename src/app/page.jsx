import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Audience } from "@/components/Audience";
import { Services } from "@/components/Services";
import { Work } from "@/components/Work";
import { Steps } from "@/components/Steps";
import { Pricing } from "@/components/Pricing";
import { About } from "@/components/About";
import { Faq } from "@/components/Faq";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { HOME_FAQS } from "@/data/home";
import { getCanonicalBaseUrl, isPlaceholderValue, siteConfig } from "@/data/site";

function buildLocalBusinessJsonLd() {
  const baseUrl = getCanonicalBaseUrl();
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.brandName,
    description: siteConfig.description,
  };
  if (!isPlaceholderValue(baseUrl)) data.url = baseUrl;
  if (!isPlaceholderValue(siteConfig.phoneDisplay)) data.telephone = siteConfig.phoneDisplay;
  if (!isPlaceholderValue(siteConfig.email)) data.email = siteConfig.email;
  if (!isPlaceholderValue(siteConfig.serviceArea)) data.areaServed = siteConfig.serviceArea;
  const sameAs = [siteConfig.githubUrl, siteConfig.linkedinUrl].filter(Boolean);
  if (sameAs.length > 0) data.sameAs = sameAs;
  return data;
}

export default function HomePage() {
  const jsonLd = buildLocalBusinessJsonLd();

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Audience />
        <Services />
        <Work />
        <Steps />
        <Pricing />
        <About />
        <Faq items={HOME_FAQS} />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
