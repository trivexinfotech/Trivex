import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { AD_SPEND_NOTE, buildWhatsAppHref, NAV_LINKS, siteConfig } from "@/data/site";
import { SERVICE_CARDS } from "@/data/home";
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from "@/components/Icons";

export function Footer() {
  const whatsappHref = buildWhatsAppHref();

  return (
    <footer id="site-footer" className="bg-navy text-paper">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <Image
                src="/logo-horizontal-dark-bg.png"
                alt={siteConfig.brandName}
                width={1014}
                height={240}
                className="h-9 w-auto"
              />
            </Link>
            <p className="text-sm text-paper/80">{siteConfig.description}</p>
            <p className="text-xs text-paper/75">{AD_SPEND_NOTE}</p>
          </div>

          <div>
            <h2 className="text-sm font-bold text-paper mb-4">Pages</h2>
            <ul className="space-y-2.5 text-sm text-paper/80">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-paper">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold text-paper mb-4">Services</h2>
            <ul className="space-y-2.5 text-sm text-paper/80">
              {SERVICE_CARDS.map((service) => (
                <li key={service.slug}>
                  <Link href={service.href} className="hover:text-paper">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex gap-4 text-xs text-paper/70">
              <Link href="/privacy-policy" className="hover:text-paper">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-paper">
                Terms
              </Link>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-bold text-paper mb-4">Contact</h2>
            <ul className="space-y-3 text-sm text-paper/85">
              <li>
                <a href={siteConfig.phoneHref} className="inline-flex items-center gap-2 hover:text-paper">
                  <Phone className="h-4 w-4 text-orange shrink-0" aria-hidden="true" />
                  <span>{siteConfig.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-paper"
                >
                  <WhatsAppIcon className="h-4 w-4 text-orange shrink-0" />
                  <span>Chat on WhatsApp</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className="inline-flex items-center gap-2 hover:text-paper">
                  <Mail className="h-4 w-4 text-orange shrink-0" aria-hidden="true" />
                  <span>{siteConfig.email}</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2 text-paper/75">
                <MapPin className="h-4 w-4 text-orange shrink-0" aria-hidden="true" />
                <span>{siteConfig.serviceArea}</span>
              </li>
            </ul>

            {(siteConfig.githubUrl || siteConfig.linkedinUrl) && (
              <div className="mt-4 flex gap-3">
                {siteConfig.githubUrl ? (
                  <a href={siteConfig.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-paper/80 hover:text-paper">
                    <GitHubIcon className="h-5 w-5" />
                  </a>
                ) : null}
                {siteConfig.linkedinUrl ? (
                  <a href={siteConfig.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-paper/80 hover:text-paper">
                    <LinkedInIcon className="h-5 w-5" />
                  </a>
                ) : null}
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-paper/15 pt-6 text-xs text-paper/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© {siteConfig.copyrightYear} {siteConfig.brandName}. All rights reserved.</p>
          <p>Built with Next.js, React, Node.js &amp; MongoDB</p>
        </div>
      </div>
    </footer>
  );
}
