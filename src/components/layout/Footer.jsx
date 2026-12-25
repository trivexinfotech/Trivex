import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { buildWhatsAppHref, FOOTER_EXPLORE_LINKS, siteConfig } from "@/data/site";
import { AD_SPEND_DISCLOSURE, PILLARS } from "@/data/content";
import { GitHubIcon, LinkedInIcon, WhatsAppIcon, } from "@/components/ui/BrandIcons";
import { TrackedAnchor } from "@/components/ui/TrackedAnchor";
export function Footer() {
    const whatsappHref = buildWhatsAppHref(`Hi ${siteConfig.brandName}, I'd like to enquire about a website or marketing plan.`);
    return (<footer id="site-footer" className="relative bg-ink text-white mt-auto overflow-hidden">
      {/* Crisp 60-degree top spectrum seam */}
      <div className="h-1.5 w-full bg-spectrum" aria-hidden="true"/>

      <div className="pointer-events-none absolute right-0 top-0 h-56 w-72 opacity-15" style={{
            background: "linear-gradient(120deg, rgba(14,243,248,0.28), rgba(148,27,255,0.2), rgba(254,81,124,0.2))",
            clipPath: "polygon(35% 0, 100% 0, 100% 100%, 0 100%)",
        }} aria-hidden="true"/>

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block">
              <Image src="/logo-horizontal-dark-bg.png" alt={siteConfig.brandName} width={1014} height={240} className="h-9 w-auto"/>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-white/75">
              Websites, online stores, local search visibility, paid ads,
              website monetization, and reliable ongoing care for local and
              remote businesses.
            </p>
            <p className="border-l-2 border-orange pl-3 text-xs leading-relaxed text-white/75">
              {AD_SPEND_DISCLOSURE}
            </p>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-display-wide text-sm font-semibold text-white mb-4">
              Explore
            </h2>
            <ul className="space-y-2.5 text-sm text-white/75">
              {FOOTER_EXPLORE_LINKS.map((item) => (<li key={item.href}>
                  <Link href={item.href} className="hover:text-cyan transition-colors">
                    {item.label}
                  </Link>
                </li>))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-display-wide text-sm font-semibold text-white mb-4">
              Services
            </h2>
            <ul className="space-y-2.5 text-sm text-white/75">
              {Object.values(PILLARS).map((pillar) => (<li key={pillar.key}>
                  <Link href={pillar.href} className="inline-flex items-center gap-2 hover:text-cyan transition-colors">
                    <span className="h-2 w-2 shrink-0" style={{
                backgroundColor: pillar.accentHex,
                clipPath: "polygon(0 0, 100% 0, 70% 100%, 0 100%)",
            }} aria-hidden="true"/>
                    <span>{pillar.label}</span>
                  </Link>
                </li>))}
            </ul>
            <div className="mt-6 flex items-center gap-4 text-xs text-white/65">
              <Link href="/privacy-policy" className="hover:text-white underline-offset-4 hover:underline">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-white underline-offset-4 hover:underline">
                Terms
              </Link>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h2 className="font-display-wide text-sm font-semibold text-white mb-4">
              Contact
            </h2>
            <ul className="space-y-3 text-sm text-white/80">
              <li>
                <TrackedAnchor href={siteConfig.phoneHref} eventName="call_click" eventParams={{ location: "footer" }} className="inline-flex items-center gap-2.5 hover:text-cyan transition-colors">
                  <Phone className="h-4 w-4 text-sky shrink-0" aria-hidden="true"/>
                  <span>{siteConfig.phoneDisplay}</span>
                </TrackedAnchor>
              </li>
              <li>
                <TrackedAnchor href={whatsappHref} target="_blank" rel="noopener noreferrer" eventName="whatsapp_click" eventParams={{ location: "footer" }} className="inline-flex items-center gap-2.5 hover:text-cyan transition-colors">
                  <WhatsAppIcon className="h-4 w-4 text-orange shrink-0"/>
                  <span>Chat on WhatsApp</span>
                </TrackedAnchor>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className="inline-flex items-center gap-2.5 hover:text-cyan transition-colors">
                  <Mail className="h-4 w-4 text-coral shrink-0" aria-hidden="true"/>
                  <span>{siteConfig.email}</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5 text-white/70">
                <MapPin className="h-4 w-4 text-violet shrink-0" aria-hidden="true"/>
                <span>{siteConfig.serviceArea}</span>
              </li>
            </ul>

            {(siteConfig.githubUrl || siteConfig.linkedinUrl) && (<div className="flex items-center gap-3 pt-2">
                {siteConfig.githubUrl ? (<a href={siteConfig.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="inline-flex h-9 w-9 items-center justify-center border border-white/15 text-white/80 hover:border-cyan hover:text-cyan transition-colors">
                    <GitHubIcon className="h-4 w-4"/>
                  </a>) : null}
                {siteConfig.linkedinUrl ? (<a href={siteConfig.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="inline-flex h-9 w-9 items-center justify-center border border-white/15 text-white/80 hover:border-cyan hover:text-cyan transition-colors">
                    <LinkedInIcon className="h-4 w-4"/>
                  </a>) : null}
              </div>)}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/12 pt-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {siteConfig.copyrightYear} {siteConfig.brandName}. All rights reserved.
          </p>
          <p>Built with Next.js, React, Node.js &amp; MongoDB</p>
        </div>
      </div>
    </footer>);
}
