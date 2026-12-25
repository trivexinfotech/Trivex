"use client";

import Link from "next/link";
import { Globe, MessageSquare, Search } from "lucide-react";
import { buildWhatsAppHref } from "@/data/site";
import { HERO_DATA } from "@/data/home";
import { WhatsAppIcon } from "@/components/Icons";
import { trackEvent } from "@/lib/analytics";

export function Hero() {
  const whatsappHref = buildWhatsAppHref();

  return (
    <section className="bg-paper py-16 lg:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <h1 className="text-4xl font-bold leading-tight text-navy sm:text-5xl">
            {HERO_DATA.headline}
          </h1>
          <p className="mt-5 text-lg text-body">{HERO_DATA.subtitle}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("whatsapp_click", { location: "hero" })}
              className="inline-flex items-center gap-2 rounded-xl bg-orange px-6 py-3.5 text-base font-semibold text-navy hover:opacity-90"
            >
              <WhatsAppIcon />
              <span>{HERO_DATA.primaryButton}</span>
            </a>

            <Link
              href="#work"
              className="inline-flex items-center rounded-xl border border-blue bg-paper px-6 py-3.5 text-base font-semibold text-blue hover:bg-tint"
            >
              {HERO_DATA.secondaryButton}
            </Link>
          </div>
        </div>

        {/* One simple website mockup */}
        <div className="lg:col-span-6">
          <div className="rounded-xl border border-line bg-tint p-5 sm:p-6">
            <div className="rounded-xl border border-line bg-paper p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-line pb-3 text-xs text-body">
                <span className="inline-flex items-center gap-1.5 font-semibold text-navy">
                  <Globe className="h-4 w-4 text-blue" aria-hidden="true" />
                  {HERO_DATA.mockupUrl}
                </span>
                <span>Sample layout</span>
              </div>

              <div>
                <p className="text-lg font-bold text-navy">{HERO_DATA.mockupSiteName}</p>
                <p className="mt-1 text-sm text-body">{HERO_DATA.mockupHeadline}</p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-line bg-tint p-3">
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue">
                    <Search className="h-3.5 w-3.5" aria-hidden="true" />
                    Google listing
                  </p>
                  <p className="mt-1 text-xs text-body">“{HERO_DATA.mockupSearchQuery}”</p>
                </div>

                <div className="rounded-xl border border-line bg-tint p-3">
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue">
                    <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                    Direct enquiry
                  </p>
                  <p className="mt-1 text-xs text-body">“{HERO_DATA.mockupChatText}”</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
