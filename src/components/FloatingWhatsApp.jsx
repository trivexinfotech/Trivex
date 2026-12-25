"use client";

import { useEffect, useState } from "react";
import { buildWhatsAppHref } from "@/data/site";
import { WhatsAppIcon } from "@/components/Icons";
import { trackEvent } from "@/lib/analytics";

export function FloatingWhatsApp() {
  const [pastHero, setPastHero] = useState(false);
  const [nearEnd, setNearEnd] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const targets = ["contact", "site-footer"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const visible = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        }
        setNearEnd(visible.size > 0);
      },
      { threshold: 0.05 }
    );
    for (const el of targets) observer.observe(el);

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  if (!pastHero || nearEnd) return null;

  return (
    <a
      href={buildWhatsAppHref()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      onClick={() => trackEvent("whatsapp_click", { location: "floating" })}
      className="fixed right-4 z-30 inline-flex items-center gap-2 rounded-xl bg-orange px-4 py-3 text-sm font-semibold text-navy shadow-md sm:right-6"
      style={{ bottom: "max(1.25rem, env(safe-area-inset-bottom))" }}
    >
      <WhatsAppIcon />
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  );
}
