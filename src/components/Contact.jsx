"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import { buildWhatsAppHref, siteConfig } from "@/data/site";
import { WhatsAppIcon } from "@/components/Icons";
import { ContactForm } from "@/components/ContactForm";
import { trackEvent } from "@/lib/analytics";

export function Contact() {
  return (
    <section id="contact" className="bg-paper py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold text-navy sm:text-4xl">Contact us</h2>
          <p className="mt-3 text-base text-body">
            Message us on WhatsApp, call directly, or send the short form below.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5 rounded-xl border border-line bg-tint p-6 self-start">
            <a
              href={buildWhatsAppHref()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("whatsapp_click", { location: "contact" })}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange px-5 py-3 text-sm font-semibold text-navy hover:opacity-90"
            >
              <WhatsAppIcon />
              <span>Chat on WhatsApp</span>
            </a>

            <div className="space-y-3 border-t border-line pt-4 text-sm text-navy">
              <a
                href={siteConfig.phoneHref}
                onClick={() => trackEvent("call_click", { location: "contact" })}
                className="flex items-center gap-2.5 hover:text-blue"
              >
                <Phone className="h-4 w-4 text-blue shrink-0" aria-hidden="true" />
                <span>{siteConfig.phoneDisplay}</span>
              </a>
              <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2.5 hover:text-blue">
                <Mail className="h-4 w-4 text-blue shrink-0" aria-hidden="true" />
                <span>{siteConfig.email}</span>
              </a>
              <p className="flex items-center gap-2.5 text-body">
                <MapPin className="h-4 w-4 text-blue shrink-0" aria-hidden="true" />
                <span>{siteConfig.serviceArea}</span>
              </p>
            </div>
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}
