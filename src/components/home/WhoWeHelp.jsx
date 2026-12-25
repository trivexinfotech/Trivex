"use client";
import { useState } from "react";
import Link from "next/link";
import { PILLARS, WHO_WE_HELP } from "@/data/content";
import { CheckList, SectionHeading } from "@/components/ui/SectionPrimitives";
export function WhoWeHelp() {
    const [selectedId, setSelectedId] = useState(WHO_WE_HELP[0].id);
    const current = WHO_WE_HELP.find((item) => item.id === selectedId) ?? WHO_WE_HELP[0];
    return (<section id="who-we-help" aria-labelledby="who-we-help-heading" className="relative bg-mist band-cut-both-60 py-18 sm:py-24">
      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8">
        <div className="max-w-2xl">
          <SectionHeading
            index="01 · Who we help"
            headingId="who-we-help-heading"
            title="Choose your business type to see what Trivex builds for you"
          />
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:gap-10">
          {/* Interactive vertical selector list */}
          <div role="tablist" aria-label="Business types Trivex helps" className="lg:col-span-5 flex flex-col gap-2">
            {WHO_WE_HELP.map((item, idx) => {
            const active = item.id === selectedId;
            return (<button key={item.id} type="button" role="tab" aria-selected={active} onClick={() => setSelectedId(item.id)} className={`group relative flex items-center justify-between gap-4 border px-5 py-4 text-left transition-colors cursor-pointer ${active
                    ? "border-ink bg-ink text-white"
                    : "border-ink/10 bg-paper text-ink hover:border-blue/40 hover:bg-paper"}`} style={active
                    ? {
                        clipPath: "polygon(0 0, calc(100% - 14px) 0, 100% 24px, 100% 100%, 0 100%)",
                    }
                    : undefined}>
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className={`text-xs font-mono font-semibold ${active ? "text-cyan" : "text-body"}`}>
                      0{idx + 1}
                    </span>
                    <span className="font-display-wide text-base sm:text-lg font-semibold leading-snug">
                      {item.title}
                    </span>
                  </div>
                  <span aria-hidden="true" className={`h-3 w-3 shrink-0 transition-transform ${active ? "bg-orange" : "bg-ink/15 group-hover:bg-blue"}`} style={{
                    clipPath: "polygon(0 0, 100% 50%, 0 100%)",
                }}/>
                </button>);
        })}
          </div>

          {/* Single dynamic blueprint panel */}
          <div role="tabpanel" aria-label={current.title} className="lg:col-span-7 folded-plane chamfer-tr-lg bg-paper p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 pb-4">
              <h3 className="font-display-wide text-xl sm:text-2xl font-bold text-ink">
                {current.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {current.recommendedPillars.map((pillarKey) => {
            const pillar = PILLARS[pillarKey];
            return (<Link key={pillar.key} href={pillar.href} className="inline-flex items-center gap-1.5 border px-2.5 py-1 text-xs font-semibold transition-colors hover:bg-mist" style={{
                    borderColor: pillar.borderHex,
                    color: pillar.textHex,
                }}>
                      <span className="h-2 w-2" style={{ backgroundColor: pillar.accentHex }} aria-hidden="true"/>
                      <span>{pillar.shortLabel}</span>
                    </Link>);
        })}
              </div>
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div className="border-l-2 border-coral pl-4">
                <p className="text-xs font-semibold text-coral mb-1.5">
                  Typical problem
                </p>
                <p className="text-[15px] leading-relaxed text-body">
                  {current.typicalProblem}
                </p>
              </div>

              <div className="border-l-2 border-blue pl-4">
                <p className="text-xs font-semibold text-blue-ink mb-1.5">
                  What Trivex builds
                </p>
                <p className="text-[15px] leading-relaxed text-ink">
                  {current.whatTrivexBuilds}
                </p>
              </div>
            </div>

            <div className="mt-7 border-t border-ink/10 pt-5">
              <p className="text-xs font-semibold text-body mb-3">
                Included capabilities
              </p>
              <CheckList items={current.keyOutputs} iconClassName="text-blue-ink" />
            </div>
          </div>
        </div>
      </div>
    </section>);
}
