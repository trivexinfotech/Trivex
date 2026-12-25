"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { buildWhatsAppHref, NAV_LINKS, siteConfig } from "@/data/site";
import { WhatsAppIcon } from "@/components/Icons";
import { trackEvent } from "@/lib/analytics";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const whatsappHref = buildWhatsAppHref();

  // Close mobile menu on Escape and lock page scroll while open
  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-20">
        <Link href="/" aria-label={`${siteConfig.brandName} home`}>
          <Image
            src="/logo-horizontal.png"
            alt={siteConfig.brandName}
            width={1014}
            height={240}
            priority
            className="h-8 w-auto md:h-10"
          />
        </Link>

        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-navy hover:text-blue transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_click", { location: "navbar" })}
            className="inline-flex items-center gap-2 rounded-xl bg-orange px-4 py-2.5 text-sm font-semibold text-navy hover:opacity-90"
          >
            <WhatsAppIcon />
            <span className="hidden sm:inline">Message on WhatsApp</span>
            <span className="sm:hidden">WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-paper text-navy lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Simple mobile menu */}
      {menuOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-line bg-paper px-4 py-5 lg:hidden"
        >
          <ul className="space-y-3">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-1 text-base font-medium text-navy hover:text-blue"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              trackEvent("whatsapp_click", { location: "mobile_menu" });
              setMenuOpen(false);
            }}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-orange px-5 py-3 text-sm font-semibold text-navy"
          >
            <WhatsAppIcon />
            <span>Chat on WhatsApp</span>
          </a>
        </nav>
      ) : null}
    </header>
  );
}
