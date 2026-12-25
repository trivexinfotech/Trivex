import { ViewTransition } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { buildWhatsAppHref, siteConfig } from "@/data/site";
import { PILLARS, SERVICE_DETAILS } from "@/data/content";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { TrackedAnchor } from "@/components/ui/TrackedAnchor";
import { Button } from "@/components/ui/button";
import { ResponsiveReflowDemo } from "@/components/services/ResponsiveReflowDemo";
import { SeoChecklistDemo } from "@/components/services/SeoChecklistDemo";
import { AdsFlowDemo } from "@/components/services/AdsFlowDemo";
import { CareBoardDemo } from "@/components/services/CareBoardDemo";
export function ServicePageTemplate({ slug }) {
    const detail = SERVICE_DETAILS[slug];
    const pillar = PILLARS[detail.pillar];
    const whatsappHref = buildWhatsAppHref(pillar.whatsappDraft);
    return (<div className="flex min-h-screen flex-col bg-paper">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-ink/8 bg-paper py-14 sm:py-20">
          <div aria-hidden="true" className="pointer-events-none absolute right-0 top-0 h-full w-1/3 opacity-20" style={{
            background: `linear-gradient(120deg, ${pillar.accentHex}33, transparent)`,
            clipPath: "polygon(35% 0, 100% 0, 100% 100%, 0 100%)",
        }}/>
          <div className="relative mx-auto max-w-7xl px-6 sm:px-8">
            <div className="flex flex-wrap items-center gap-3 text-sm mb-4">
              <Link href="/#services" className="font-medium text-blue-ink hover:underline underline-offset-4">
                All services
              </Link>
              <span className="text-body/50">/</span>
              <span className="px-2.5 py-0.5 text-xs font-semibold" style={{
            backgroundColor: pillar.softBg,
            color: pillar.textHex,
        }}>
                {pillar.shortLabel}
              </span>
            </div>

            <ViewTransition name={`service-title-${detail.pillar}`}>
              <h1 className="font-display-wide max-w-4xl text-3xl sm:text-5xl font-bold text-ink leading-[1.08]">
                {detail.title}
              </h1>
            </ViewTransition>

            <p className="prose-measure mt-5 text-[17px] leading-[1.65] text-body">
              {detail.lead}
            </p>
            <p className="mt-3 text-sm font-medium text-ink/80">
              {detail.whoIsItFor}
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <Button asChild size="lg">
                <TrackedAnchor href={whatsappHref} target="_blank" rel="noopener noreferrer" eventName="whatsapp_click" eventParams={{ location: `service_${slug}` }}>
                  <WhatsAppIcon className="h-4 w-4"/>
                  <span>Ask about {pillar.shortLabel} on WhatsApp</span>
                </TrackedAnchor>
              </Button>
              <Link href="/#contact" className="btn-trivex-outline">
                <span className="px-6 py-3.5 text-sm sm:text-base">
                  Request a quote
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* Distinct interactive demo */}
        <section className="bg-mist band-cut-both-60 py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <div className="max-w-2xl mb-8">
              <h2 className="font-display-wide text-2xl sm:text-3xl font-bold text-ink">
                {detail.outcomesTitle}
              </h2>
              <p className="mt-2.5 text-[16px] leading-relaxed text-body">
                {detail.outcomesNote}
              </p>
            </div>

            {slug === "website-development" ? <ResponsiveReflowDemo /> : null}
            {slug === "seo-local-growth" ? <SeoChecklistDemo /> : null}
            {slug === "google-ads-and-monetization" ? <AdsFlowDemo /> : null}
            {slug === "website-care-support" ? <CareBoardDemo /> : null}
          </div>
        </section>

        {/* Deliverables */}
        <section className="mx-auto max-w-7xl px-6 py-14 sm:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <h2 className="font-display-wide text-2xl sm:text-3xl font-bold text-ink">
                What is included
              </h2>
              <p className="mt-3 text-[16px] leading-relaxed text-body">
                Every {siteConfig.brandName} engagement is scoped cleanly around
                your business before work starts—no hidden add-ons.
              </p>
            </div>
            <ul className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
              {detail.deliverables.map((item) => (<li key={item} className="folded-plane chamfer-tr bg-paper p-5 flex items-start gap-3">
                  <Check className="h-5 w-5 mt-0.5 shrink-0" style={{ color: pillar.textHex }} aria-hidden="true"/>
                  <span className="text-sm font-medium text-ink leading-relaxed">
                    {item}
                  </span>
                </li>))}
            </ul>
          </div>
        </section>

        {/* Service FAQs */}
        <div className="border-t border-ink/8 bg-mist/45">
          <FaqAccordion items={detail.faqs} sectionIndex="Service FAQ" heading={`Common questions on ${pillar.shortLabel.toLowerCase()}`} intro={`Straightforward answers before you book a call with ${siteConfig.brandName}.`}/>
        </div>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>);
}
