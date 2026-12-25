"use client";
import { useEffect, useRef, useState, ViewTransition } from "react";
import Link from "next/link";
import { Globe, Search, ShieldCheck, TrendingUp } from "lucide-react";
import { ADS_PANELS, PILLARS, SERVICE_STORY_ITEMS } from "@/data/content";
import { CheckList, SectionHeading } from "@/components/ui/SectionPrimitives";
import { Button } from "@/components/ui/button";
function ServiceVisualStage({ activePillar }) {
    const pillar = PILLARS[activePillar];
    return (<div className="folded-plane chamfer-tr-lg bg-paper p-6 sm:p-7">
      <div className="flex items-center justify-between border-b border-ink/10 pb-4 mb-5">
        <div className="flex items-center gap-2.5">
          <span className="h-3 w-3 shrink-0" style={{
            backgroundColor: pillar.accentHex,
            clipPath: "polygon(0 0, 100% 0, 75% 100%, 0 100%)",
        }} aria-hidden="true"/>
          <span className="font-display-wide text-sm font-bold text-ink">
            {pillar.label}
          </span>
        </div>
        <span className="text-xs font-semibold px-2.5 py-0.5" style={{
            backgroundColor: pillar.softBg,
            color: pillar.textHex,
        }}>
          {pillar.shortLabel}
        </span>
      </div>

      {activePillar === "websites" ? (<div className="space-y-3">
          <div className="border border-ink/10 bg-mist p-3.5">
            <div className="flex items-center justify-between text-xs text-body mb-2">
              <span className="font-semibold text-ink">Storefront + Admin Panel</span>
              <span className="text-blue-ink font-medium">Mobile-first</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-paper border border-ink/8 p-2">
                <div className="h-2 w-10 bg-blue/30 mb-1.5"/>
                <div className="h-4 w-full bg-frost"/>
                <p className="mt-1.5 text-[11px] font-medium text-ink">Catalog</p>
              </div>
              <div className="bg-paper border border-ink/8 p-2">
                <div className="h-2 w-12 bg-cyan/50 mb-1.5"/>
                <div className="h-4 w-full bg-frost"/>
                <p className="mt-1.5 text-[11px] font-medium text-ink">Live Stock</p>
              </div>
              <div className="bg-paper border border-ink/8 p-2">
                <div className="h-2 w-10 bg-indigo/40 mb-1.5"/>
                <div className="h-4 w-full bg-frost"/>
                <p className="mt-1.5 text-[11px] font-medium text-ink">Credit Ledger</p>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between border-l-2 border-blue bg-paper px-3.5 py-2.5 text-xs text-body">
            <span>Fast checkout &amp; direct WhatsApp order desk</span>
            <Globe className="h-4 w-4 text-blue" aria-hidden="true"/>
          </div>
        </div>) : null}

      {activePillar === "seo" ? (<div className="space-y-3">
          <div className="border border-ink/10 bg-mist p-3.5">
            <div className="flex items-center gap-2 border border-ink/10 bg-paper px-3 py-2 text-xs text-ink mb-3">
              <Search className="h-3.5 w-3.5 text-violet" aria-hidden="true"/>
              <span>local service + your city</span>
            </div>
            <div className="space-y-2 bg-paper border border-ink/8 p-3">
              <p className="text-[11px] font-medium text-blue-ink">
                yourbusiness.example · Local Business Profile
              </p>
              <p className="text-sm font-semibold text-ink">
                Clear hours, accurate service pages &amp; structured data
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                <span className="bg-frost px-2 py-0.5 text-[11px] text-ink">
                  On-page headings
                </span>
                <span className="bg-frost px-2 py-0.5 text-[11px] text-ink">
                  Google Business
                </span>
                <span className="bg-frost px-2 py-0.5 text-[11px] text-ink">
                  Sitemap &amp; Schema
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between border-l-2 border-violet bg-paper px-3.5 py-2.5 text-xs text-body">
            <span>Turns social &amp; chat visitors into repeat site readers</span>
            <TrendingUp className="h-4 w-4 text-violet" aria-hidden="true"/>
          </div>
        </div>) : null}

      {activePillar === "care" ? (<div className="space-y-3">
          <div className="border border-ink/10 bg-mist p-3.5 space-y-2">
            {[
                { label: "Content & product updates", status: "Ready" },
                { label: "Speed & mobile layout check", status: "Verified" },
                { label: "Off-site backups & security scan", status: "Scheduled" },
                { label: "Plain-English monthly report", status: "Included" },
            ].map((row) => (<div key={row.label} className="flex items-center justify-between bg-paper border border-ink/8 px-3 py-2 text-xs">
                <span className="text-ink font-medium">{row.label}</span>
                <span className="font-semibold text-[#0C7BA0]">{row.status}</span>
              </div>))}
          </div>
          <div className="flex items-center justify-between border-l-2 border-sky bg-paper px-3.5 py-2.5 text-xs text-body">
            <span>Hosting help and fast bug fixes without hassle</span>
            <ShieldCheck className="h-4 w-4 text-[#0C7BA0]" aria-hidden="true"/>
          </div>
        </div>) : null}

      <div className="mt-5 pt-4 border-t border-ink/10 flex items-center justify-between">
        <span className="text-xs text-body">Interactive walkthrough inside</span>
        <Link href={pillar.href} className="text-sm font-semibold text-blue-ink hover:underline underline-offset-4">
          Open service page
        </Link>
      </div>
    </div>);
}
export function ServicesStory() {
    const [activePillar, setActivePillar] = useState("websites");
    const stepRefs = useRef({});
    const storySteps = SERVICE_STORY_ITEMS.filter((item) => item.pillar !== "ads");
    const adsItem = SERVICE_STORY_ITEMS.find((item) => item.pillar === "ads");
    useEffect(() => {
        const entries = Object.entries(stepRefs.current).filter((entry) => entry[1] !== null);
        if (entries.length === 0)
            return;
        const observer = new IntersectionObserver((observed) => {
            for (const item of observed) {
                if (item.isIntersecting) {
                    const key = item.target.getAttribute("data-pillar");
                    if (key)
                        setActivePillar(key);
                }
            }
        }, { rootMargin: "-35% 0px -45% 0px", threshold: 0.05 });
        for (const [, el] of entries) {
            observer.observe(el);
        }
        return () => observer.disconnect();
    }, []);
    const websitesItem = storySteps[0];
    const seoItem = storySteps[1];
    const careItem = storySteps[2];
    return (<section id="services" aria-labelledby="services-heading" className="relative z-10">
      {/* Part 1: Scroll story for Websites & SEO */}
      <div className="mx-auto max-w-7xl px-6 pt-18 pb-16 sm:px-8 lg:pt-24 lg:pb-20">
        <div className="max-w-2xl">
          <SectionHeading
            index="02 · Services"
            headingId="services-heading"
            barColorClass="bg-violet"
            title="Everything your business needs to get found, win enquiries and earn online"
          />
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6 space-y-12 lg:space-y-20">
            {[websitesItem, seoItem].map((item) => {
            const pillar = PILLARS[item.pillar];
            return (<div key={item.pillar} data-pillar={item.pillar} ref={(el) => {
                    stepRefs.current[item.pillar] = el;
                }} onMouseEnter={() => setActivePillar(item.pillar)} className="border-l-2 pl-5 sm:pl-6 transition-colors" style={{ borderColor: pillar.accentHex }}>
                  <p className="text-xs font-mono font-semibold mb-2" style={{ color: pillar.textHex }}>
                    {item.index} · {pillar.shortLabel}
                  </p>
                  <ViewTransition name={`service-title-${item.pillar}`}>
                    <h3 className="font-display-wide text-2xl font-bold text-ink">
                      {item.title}
                    </h3>
                  </ViewTransition>
                  <p className="mt-3 text-[16px] leading-relaxed text-body">
                    {item.summary}
                  </p>
                  <div className="mt-4">
                    <CheckList items={item.highlights} iconColor={pillar.textHex} className="space-y-2" />
                  </div>
                  <div className="mt-5">
                    <Link href={pillar.href} className="btn-trivex-outline">
                      <span className="px-4 py-2 text-sm" style={{ color: pillar.textHex }}>
                        {item.ctaLabel}
                      </span>
                    </Link>
                  </div>

                  {/* Mobile inline stage */}
                  <div className="mt-6 lg:hidden">
                    <ServiceVisualStage activePillar={item.pillar}/>
                  </div>
                </div>);
        })}
          </div>

          {/* Desktop sticky visual */}
          <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-28">
            <ServiceVisualStage activePillar={activePillar === "care" ? "seo" : activePillar}/>
          </div>
        </div>
      </div>

      {/* Part 2: Navy Ads & Monetization Event Band */}
      {adsItem ? (<div className="relative bg-ink text-white band-cut-both-60 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 text-sm font-semibold text-orange mb-3">
                <span className="inline-block h-4 w-1.5 bg-coral" style={{ transform: "skewX(-30deg)" }} aria-hidden="true"/>
                <span>03 · Ads, growth &amp; monetization</span>
              </div>
              <ViewTransition name="service-title-ads">
                <h3 className="font-display-wide text-3xl sm:text-4xl font-bold text-white leading-tight">
                  Two ways to make online traffic pay off
                </h3>
              </ViewTransition>
              <p className="mt-4 text-[17px] leading-relaxed text-white/80">
                {adsItem.summary}
              </p>
            </div>

            {/* Two clearly separated panels with a 60-degree seam */}
            <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:gap-8">
              {ADS_PANELS.map((panel) => (<div key={panel.id} className="folded-plane-navy chamfer-tr-lg p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <span className={`inline-block border-l-2 px-3 py-1 text-xs font-semibold mb-4 ${panel.eyebrowClass}`}>
                      {panel.eyebrow}
                    </span>
                    <h4 className="font-display-wide text-2xl font-bold text-white">
                      {panel.title}
                    </h4>
                    <p className="mt-3 text-sm leading-relaxed text-white/78">
                      {panel.description}
                    </p>
                    <div className="mt-5">
                      <CheckList
                        items={panel.bullets}
                        iconClassName={panel.iconColorClass}
                        itemClassName="text-sm text-white/90"
                      />
                    </div>
                  </div>
                  {panel.footnote ? (
                    <p className="mt-6 border-t border-white/12 pt-4 text-xs text-white/70">
                      {panel.footnote}
                    </p>
                  ) : (
                    <div className="mt-6 border-t border-white/12 pt-4 flex flex-wrap items-center justify-between gap-3">
                      <Button asChild size="md">
                        <Link href={panel.primaryHref}>
                          {panel.primaryLabel}
                        </Link>
                      </Button>
                      <Link href={panel.secondaryHref} className="text-xs font-semibold text-cyan hover:underline underline-offset-4">
                        {panel.secondaryLabel}
                      </Link>
                    </div>
                  )}
                </div>))}
            </div>
          </div>
        </div>) : null}

      {/* Part 3: Monthly Care & Website Assistance */}
      {careItem ? (<div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div data-pillar="care" ref={(el) => {
                stepRefs.current.care = el;
            }} className="lg:col-span-6 border-l-2 border-sky pl-5 sm:pl-6">
              <p className="text-xs font-mono font-semibold text-[#0C7BA0] mb-2">
                {careItem.index} · {PILLARS.care.shortLabel}
              </p>
              <ViewTransition name="service-title-care">
                <h3 className="font-display-wide text-2xl sm:text-3xl font-bold text-ink">
                  {careItem.title}
                </h3>
              </ViewTransition>
              <p className="mt-3 text-[16px] leading-relaxed text-body">
                {careItem.summary}
              </p>
              <div className="mt-4">
                <CheckList items={careItem.highlights} iconClassName="text-[#0C7BA0]" className="space-y-2" />
              </div>
              <div className="mt-6">
                <Link href={PILLARS.care.href} className="btn-trivex-outline">
                  <span className="px-5 py-2.5 text-sm text-[#0C7BA0]">
                    {careItem.ctaLabel}
                  </span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ServiceVisualStage activePillar="care"/>
            </div>
          </div>
        </div>) : null}
    </section>);
}
