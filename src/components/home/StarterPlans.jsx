import Link from "next/link";
import { PILLARS, STARTER_PLANS } from "@/data/content";
import { CheckList, SectionHeading } from "@/components/ui/SectionPrimitives";
import { Button } from "@/components/ui/button";
export function StarterPlans() {
    return (<section id="pricing" aria-labelledby="pricing-heading" className="relative z-10 mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-24">
      <div className="max-w-2xl">
        <SectionHeading
          index="06 · Starter plans"
          headingId="pricing-heading"
          barColorClass="bg-coral"
          title="Flexible scopes tailored to your stage—quote-based, never cookie-cutter"
          description="Every business has different pages, products, and goals. Use these three starting scopes to pick your direction, then get an exact quote after a quick call."
          descriptionClassName="prose-measure mt-4 text-[17px] leading-relaxed text-body"
        />
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-stretch">
        {STARTER_PLANS.map((plan, idx) => {
            const pillar = PILLARS[plan.pillar];
            const isMiddle = idx === 1;
            const colSpan = isMiddle ? "lg:col-span-4 lg:-translate-y-2" : "lg:col-span-4";
            return (<article key={plan.id} className={`${colSpan} folded-plane chamfer-tr-lg bg-paper flex flex-col justify-between overflow-hidden ${isMiddle ? "ring-1 ring-coral/40 shadow-lg" : ""}`}>
              <div>
                <div className="h-1.5 w-full" style={{
                    background: isMiddle
                        ? "linear-gradient(120deg, #FF9E52, #FE517C)"
                        : pillar.accentHex,
                }} aria-hidden="true"/>

                <div className="p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display-wide text-2xl font-bold text-ink">
                      {plan.name}
                    </h3>
                    <span className="px-2.5 py-1 text-[11px] font-semibold" style={{
                    backgroundColor: pillar.softBg,
                    color: pillar.textHex,
                }}>
                      {plan.pricingLabel}
                    </span>
                  </div>

                  <p className="mt-1.5 text-sm font-medium text-ink/85">
                    {plan.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-body border-b border-ink/10 pb-4">
                    {plan.idealFor}
                  </p>

                  <div className="mt-5">
                    <CheckList items={plan.includes} iconColor={pillar.textHex} />
                  </div>
                </div>
              </div>

              <div className="border-t border-ink/10 bg-mist/80 px-6 py-5 sm:px-7 space-y-4">
                <p className="text-xs leading-relaxed text-body">
                  {plan.adSpendNote}
                </p>
                {isMiddle ? (
                  <Button asChild className="w-full py-3">
                    <Link href="#contact">Request a {plan.name} quote</Link>
                  </Button>
                ) : (
                  <Link href="#contact" className="btn-trivex-outline w-full">
                    <span className="px-5 py-3 text-sm">
                      Request a {plan.name} quote
                    </span>
                  </Link>
                )}
              </div>
            </article>);
        })}
      </div>
    </section>);
}
