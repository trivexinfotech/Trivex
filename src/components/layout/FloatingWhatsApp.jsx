"use client";
import { useEffect, useState } from "react";
import { buildWhatsAppHref, siteConfig } from "@/data/site";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";
export function FloatingWhatsApp() {
    const [pastHero, setPastHero] = useState(false);
    const [coveredByFooterOrContact, setCoveredByFooterOrContact] = useState(false);
    useEffect(() => {
        const onScroll = () => {
            setPastHero(window.scrollY > 280);
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);
    useEffect(() => {
        const contactEl = document.getElementById("contact");
        const footerEl = document.getElementById("site-footer");
        const targets = [contactEl, footerEl].filter((el) => el !== null);
        if (targets.length === 0)
            return;
        const visibleSet = new Set();
        const observer = new IntersectionObserver((entries) => {
            for (const entry of entries) {
                if (entry.isIntersecting) {
                    visibleSet.add(entry.target);
                }
                else {
                    visibleSet.delete(entry.target);
                }
            }
            setCoveredByFooterOrContact(visibleSet.size > 0);
        }, { threshold: 0.05 });
        for (const target of targets) {
            observer.observe(target);
        }
        return () => observer.disconnect();
    }, []);
    const visible = pastHero && !coveredByFooterOrContact;
    const href = buildWhatsAppHref(siteConfig.defaultWhatsappMessage);
    return (<div className={`fixed z-30 right-4 sm:right-6 transition-all duration-200 ${visible
            ? "opacity-100 translate-y-0"
            : "pointer-events-none opacity-0 translate-y-3"}`} style={{
            bottom: "max(1.25rem, env(safe-area-inset-bottom))",
        }}>
      <Button asChild className="px-4 py-3 shadow-lg shadow-ink/15">
        <a href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" tabIndex={visible ? 0 : -1} onClick={() => trackEvent("whatsapp_click", { location: "floating" })}>
          <WhatsAppIcon className="h-4 w-4"/>
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      </Button>
    </div>);
}
