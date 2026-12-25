"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu } from "lucide-react";
import { buildWhatsAppHref, NAV_LINKS, siteConfig } from "@/data/site";
import { PILLARS } from "@/data/content";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { trackEvent } from "@/lib/analytics";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const whatsappHref = buildWhatsAppHref(siteConfig.defaultWhatsappMessage);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 ${
        scrolled
          ? "folded-plane-glass border-b border-ink/10"
          : "bg-paper/95 border-b border-ink/6"
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 transition-[height] duration-200 ${
          scrolled ? "h-16" : "h-20"
        }`}
      >
        <Link
          href="/"
          aria-label={`${siteConfig.brandName} home`}
          className="flex items-center shrink-0 focus-visible:outline-2"
        >
          <Image
            src="/logo-horizontal.png"
            alt={siteConfig.brandName}
            width={1014}
            height={240}
            priority
            className="h-8 w-auto md:h-10"
          />
        </Link>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[15px] font-medium text-ink/85 transition-colors hover:text-blue-ink py-1"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <Button asChild size="md" className="px-4 sm:px-5">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("whatsapp_click", { location: "navbar" })}
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span className="hidden sm:inline">Chat on WhatsApp</span>
              <span className="sm:hidden">WhatsApp</span>
            </a>
          </Button>

          <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                aria-label="Open navigation menu"
                className="lg:hidden"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </Button>
            </SheetTrigger>

            <SheetContent
              id="mobile-nav-drawer"
              closeLabel="Close navigation menu"
              aria-describedby={undefined}
            >
              <SheetTitle className="sr-only">Mobile navigation</SheetTitle>

              <div className="flex items-center px-6 py-5 border-b border-ink/8">
                <Image
                  src="/logo-horizontal.png"
                  alt={siteConfig.brandName}
                  width={1014}
                  height={240}
                  className="h-8 w-auto"
                />
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-6">
                <ul className="space-y-1">
                  {NAV_LINKS.map((item) => (
                    <li key={item.href}>
                      <SheetClose asChild>
                        <Link
                          href={item.href}
                          className="block py-2.5 text-lg font-display-wide font-semibold text-ink hover:text-blue-ink border-b border-ink/6"
                        >
                          {item.label}
                        </Link>
                      </SheetClose>
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <p className="text-xs font-semibold text-body/80 mb-3">
                    Service pages
                  </p>
                  <ul className="space-y-2">
                    {Object.values(PILLARS).map((pillar) => (
                      <li key={pillar.key}>
                        <SheetClose asChild>
                          <Link
                            href={pillar.href}
                            className="flex items-center gap-2.5 py-1.5 text-sm font-medium text-ink/90 hover:text-blue-ink"
                          >
                            <span
                              className="h-2.5 w-2.5 shrink-0"
                              style={{
                                backgroundColor: pillar.accentHex,
                                clipPath:
                                  "polygon(0 0, 100% 0, 75% 100%, 0 100%)",
                              }}
                              aria-hidden="true"
                            />
                            <span>{pillar.shortLabel}</span>
                          </Link>
                        </SheetClose>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="border-t border-ink/10 bg-mist p-6 space-y-3">
                <Button asChild className="w-full py-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      trackEvent("whatsapp_click", {
                        location: "mobile_drawer",
                      });
                      setDrawerOpen(false);
                    }}
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </Button>
                <p className="text-xs text-body text-center">
                  {siteConfig.serviceArea}
                </p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
