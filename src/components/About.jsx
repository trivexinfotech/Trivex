import Image from "next/image";
import { MapPin } from "lucide-react";
import { siteConfig } from "@/data/site";
import { GitHubIcon, LinkedInIcon } from "@/components/Icons";

export function About() {
  return (
    <section id="about" className="bg-paper py-16 lg:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="rounded-xl border border-line bg-tint p-6">
            {siteConfig.portraitSrc ? (
              <div className="relative aspect-4/3 w-full overflow-hidden rounded-xl border border-line bg-paper">
                <Image
                  src={siteConfig.portraitSrc}
                  alt={`${siteConfig.founderName}, ${siteConfig.founderRole}`}
                  fill
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="flex h-56 items-center justify-center rounded-xl border border-line bg-paper p-6">
                <Image
                  src="/logo.png"
                  alt={`${siteConfig.brandName} logo`}
                  width={1079}
                  height={873}
                  className="h-36 w-auto object-contain"
                />
              </div>
            )}

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-body">
              <span className="font-semibold text-navy">{siteConfig.founderName}</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-blue" aria-hidden="true" />
                {siteConfig.serviceArea}
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <h2 className="text-3xl font-bold text-navy sm:text-4xl">
            About {siteConfig.brandName}
          </h2>
          <p className="mt-3 text-base text-body">
            One partner for both building your site and growing your enquiries.
          </p>
          <p className="mt-5 text-base text-body">{siteConfig.founderBio}</p>

          {(siteConfig.githubUrl || siteConfig.linkedinUrl) && (
            <div className="mt-6 flex flex-wrap gap-3">
              {siteConfig.githubUrl ? (
                <a
                  href={siteConfig.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-line bg-paper px-4 py-2 text-xs font-semibold text-blue hover:bg-tint"
                >
                  <GitHubIcon />
                  <span>GitHub</span>
                </a>
              ) : null}
              {siteConfig.linkedinUrl ? (
                <a
                  href={siteConfig.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-line bg-paper px-4 py-2 text-xs font-semibold text-blue hover:bg-tint"
                >
                  <LinkedInIcon />
                  <span>LinkedIn</span>
                </a>
              ) : null}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
