"use client";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { buildWhatsAppHref, siteConfig } from "@/data/site";
import { BusinessStage } from "@/components/home/BusinessStage";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";
export function HeroSection() {
    const prefersReducedMotion = useReducedMotion();
    const whatsappHref = buildWhatsAppHref(siteConfig.defaultWhatsappMessage);
    return (<section aria-labelledby="hero-heading" className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28">
      {/* Folded 60-degree light planes entering cleanly along the 60° axis */}
      {prefersReducedMotion ? (<div aria-hidden="true" className="pointer-events-none absolute right-0 top-0 h-full w-1/2 opacity-40" style={{
                background: "linear-gradient(120deg, rgba(14,243,248,0.12), rgba(51,126,242,0.1) 45%, rgba(148,27,255,0.08))",
                clipPath: "polygon(36% 0, 100% 0, 100% 100%, 6% 100%)",
            }}/>) : (<motion.div aria-hidden="true" initial={{ opacity: 0, x: 48, y: -24 }} animate={{ opacity: 0.45, x: 0, y: 0 }} transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }} className="pointer-events-none absolute right-0 top-0 h-full w-1/2" style={{
                background: "linear-gradient(120deg, rgba(14,243,248,0.14), rgba(51,126,242,0.11) 45%, rgba(148,27,255,0.09))",
                clipPath: "polygon(36% 0, 100% 0, 100% 100%, 6% 100%)",
            }}/>)}

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Headline immediately visible without waiting for JS */}
          <div className="lg:col-span-6 lg:pt-3">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-2.5 w-10 bg-spectrum" style={{
            clipPath: "polygon(0 0, 100% 0, calc(100% - 7px) 100%, 0 100%)",
        }} aria-hidden="true"/>
              <span className="text-sm font-medium text-body">
                {siteConfig.serviceArea}
              </span>
            </div>

            <h1 id="hero-heading" className="hero-display">
              Get your business online, found on Google and earning more
            </h1>

            <p className="prose-measure mt-6 text-[17px] leading-[1.65] text-body">
              Trivex builds mobile-first websites and online stores, improves
              your Google visibility, runs focused paid ads, sets up ad revenue
              on content sites, and looks after your site month after month.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button asChild size="lg">
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("whatsapp_click", { location: "hero" })}>
                  <WhatsAppIcon className="h-4 w-4"/>
                  <span>Chat on WhatsApp</span>
                </a>
              </Button>

              <Link href="#work" className="btn-trivex-outline">
                <span className="px-6 py-3.5 text-base">See our work</span>
              </Link>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-2 border-t border-ink/10 pt-5 text-sm text-body">
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 bg-blue" aria-hidden="true"/>
                Websites &amp; stores
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 bg-violet" aria-hidden="true"/>
                Local SEO
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 bg-coral" aria-hidden="true"/>
                Ads &amp; monetization
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 bg-sky" aria-hidden="true"/>
                Monthly care
              </span>
            </div>
          </div>

          {/* Right column: Interactive isometric BusinessStage */}
          <div className="lg:col-span-6">
            <BusinessStage />
          </div>
        </div>
      </div>
    </section>);
}
