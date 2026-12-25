import { HOW_IT_WORKS, PILLARS } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionPrimitives";
export function HowItWorks() {
    return (<section id="how-it-works" aria-labelledby="how-it-works-heading" className="relative bg-mist band-cut-both-60 py-18 sm:py-24">
      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8">
        <div className="max-w-2xl">
          <SectionHeading
            index="05 · How it works"
            headingId="how-it-works-heading"
            barColorClass="bg-indigo"
            title="From first call to ongoing growth on one clear path"
          />
        </div>

        {/* Continuous 60-degree folded path connecting 01 -> 04 */}
        <div className="relative mt-12">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="pointer-events-none hidden lg:block absolute left-0 right-0 top-9 h-24 w-full" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="process-path" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#337EF2"/>
                <stop offset="33%" stopColor="#941BFF"/>
                <stop offset="68%" stopColor="#FE517C"/>
                <stop offset="100%" stopColor="#12CFFD"/>
              </linearGradient>
            </defs>
            <path d="M 40 24 L 310 24 L 350 92 L 620 92 L 660 24 L 930 24 L 970 92 L 1160 92" stroke="url(#process-path)" strokeWidth="2.5" strokeOpacity="0.45"/>
          </svg>

          <ol className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS.map((step, index) => {
            const pillar = PILLARS[step.pillar];
            const staggerClass = index % 2 === 1 ? "lg:mt-14" : "";
            return (<li key={step.number} className={`${staggerClass} folded-plane chamfer-tr bg-paper p-6 relative`}>
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-flex h-10 w-12 items-center justify-center font-display-wide text-base font-bold text-ink" style={{
                    backgroundColor: pillar.softBg,
                    borderLeft: `3px solid ${pillar.accentHex}`,
                    clipPath: "polygon(0 0, calc(100% - 8px) 0, 100% 14px, 100% 100%, 0 100%)",
                }}>
                      {step.number}
                    </span>
                    <span className="h-1.5 w-8" style={{ backgroundColor: pillar.accentHex }} aria-hidden="true"/>
                  </div>
                  <h3 className="font-display-wide text-lg font-bold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-body">
                    {step.description}
                  </p>
                </li>);
        })}
          </ol>
        </div>
      </div>
    </section>);
}
