import Image from "next/image";
import { MapPin } from "lucide-react";
import { siteConfig } from "@/data/site";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { SectionHeading } from "@/components/ui/SectionPrimitives";
export function AboutSection() {
    const hasPortrait = Boolean(siteConfig.portraitSrc);
    return (<section id="about" aria-labelledby="about-heading" className="relative bg-mist band-cut-both-60 py-18 sm:py-24">
      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Chamfered portrait or geometric stacked-logo fallback */}
          <div className="lg:col-span-5">
            <div className="relative folded-plane chamfer-tr-lg bg-paper p-6 sm:p-8 overflow-hidden">
              <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-8 h-48 w-48 opacity-20" style={{
            background: "linear-gradient(120deg, #0EF3F8, #337EF2 45%, #941BFF 80%, #FE517C)",
            clipPath: "polygon(35% 0, 100% 0, 65% 100%, 0 100%)",
        }}/>

              {hasPortrait ? (<div className="relative aspect-4/3 w-full overflow-hidden chamfer-tr">
                  <Image src={siteConfig.portraitSrc} alt={`${siteConfig.founderName}, ${siteConfig.founderRole}`} fill className="object-cover"/>
                </div>) : (<div className="relative flex min-h-56 flex-col items-center justify-center border border-ink/8 bg-frost/70 p-8 chamfer-tr">
                  <Image src="/logo.png" alt={`${siteConfig.brandName} stacked logo`} width={1079} height={873} className="h-36 w-auto object-contain"/>
                </div>)}

              <div className="mt-5 flex items-center justify-between gap-4 border-t border-ink/10 pt-4 text-xs text-body">
                <span className="font-semibold text-ink">
                  {siteConfig.founderName}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-blue-ink" aria-hidden="true"/>
                  {siteConfig.serviceArea}
                </span>
              </div>
            </div>
          </div>

          {/* Copy column */}
          <div className="lg:col-span-7">
            <SectionHeading
              index={`07 · About ${siteConfig.brandName}`}
              headingId="about-heading"
              barColorClass="bg-cyan"
              title="Software engineering and practical marketing under one roof"
            />

            <p className="prose-measure mt-5 text-[17px] leading-[1.65] text-body">
              {siteConfig.founderBio}
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="border-l-2 border-blue bg-paper p-4">
                <p className="text-xs font-semibold text-blue-ink mb-1">
                  Technical craft
                </p>
                <p className="text-sm text-ink">
                  Clean code, fast mobile pages, custom admin dashboards, and
                  dependable hosting &amp; security care.
                </p>
              </div>
              <div className="border-l-2 border-coral bg-paper p-4">
                <p className="text-xs font-semibold text-coral mb-1">
                  Growth focus
                </p>
                <p className="text-sm text-ink">
                  Local search clarity, purposeful paid campaigns, and ad
                  monetization layouts built to earn.
                </p>
              </div>
            </div>

            {(siteConfig.githubUrl || siteConfig.linkedinUrl) && (<div className="mt-6 flex flex-wrap gap-3">
                {siteConfig.githubUrl ? (<a href={siteConfig.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-ink/15 bg-paper px-4 py-2 text-xs font-semibold text-ink hover:border-blue">
                    <GitHubIcon className="h-4 w-4"/>
                    <span>GitHub</span>
                  </a>) : null}
                {siteConfig.linkedinUrl ? (<a href={siteConfig.linkedinUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-ink/15 bg-paper px-4 py-2 text-xs font-semibold text-ink hover:border-blue">
                    <LinkedInIcon className="h-4 w-4"/>
                    <span>LinkedIn</span>
                  </a>) : null}
              </div>)}
          </div>
        </div>
      </div>
    </section>);
}
