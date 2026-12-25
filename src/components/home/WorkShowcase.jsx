"use client";
import { useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { PILLARS, WORK_FILTER_TABS, WORK_ITEMS } from "@/data/content";
import { WorkPreviewMockup } from "@/components/home/WorkPreviewMockups";
import { SectionHeading } from "@/components/ui/SectionPrimitives";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
export function WorkShowcase() {
    const [filter, setFilter] = useState("all");
    const visibleItems = WORK_ITEMS.filter((item) => {
        if (filter === "all")
            return true;
        return item.category === filter;
    });
    function renderAction(item) {
        if (item.useEcommerceConfigUrl) {
            if (!siteConfig.ecommerceDemoUrl)
                return null;
            return (<a href={siteConfig.ecommerceDemoUrl} target="_blank" rel="noopener noreferrer" className="chamfer-btn inline-flex items-center border border-blue/40 bg-paper px-4 py-2 text-xs font-semibold text-blue-ink hover:bg-mist transition-colors">
          Open live sample
        </a>);
        }
        if (item.actionHref && item.actionLabel) {
            return (
              <Button asChild size="sm">
                <Link href={item.actionHref}>{item.actionLabel}</Link>
              </Button>
            );
        }
        return null;
    }
    return (<section id="work" aria-labelledby="work-heading" className="relative z-10 mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-24">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <SectionHeading
            index="04 · Work & proof"
            headingId="work-heading"
            title="Real interface patterns, sample builds and interactive concept demos"
          />
        </div>

        <Tabs value={filter} onValueChange={setFilter} className="self-start">
          <TabsList aria-label="Filter work items" className="chamfer-tr">
            {WORK_FILTER_TABS.map((tab) => (
              <TabsTrigger key={tab.id} value={tab.id} className="px-3.5 py-2">
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {/* Asymmetric showcase grid: wide featured builds + crisp secondary rows */}
      <div className="mt-10 grid gap-6 md:grid-cols-12">
        {visibleItems.map((item, idx) => {
            const pillar = PILLARS[item.pillar];
            const spanClass = filter === "all" && idx < 2
                ? "md:col-span-6"
                : filter === "all" && idx === 5
                    ? "md:col-span-12"
                    : filter === "all"
                        ? "md:col-span-4"
                        : "md:col-span-6";
            return (<div key={item.id} className={`${spanClass} bg-ink/12 p-px chamfer-tr-lg shadow-sm`}>
              <article className="h-full chamfer-tr-lg bg-paper p-5 sm:p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold" style={{
                    backgroundColor: pillar.softBg,
                    color: pillar.textHex,
                }}>
                    <span className="h-1.5 w-1.5" style={{ backgroundColor: pillar.accentHex }} aria-hidden="true"/>
                    {item.badge}
                  </span>
                  <span className="text-xs font-medium text-body">
                    {pillar.shortLabel}
                  </span>
                </div>

                <WorkPreviewMockup id={item.id}/>

                <h3 className="mt-5 font-display-wide text-xl font-bold text-ink leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-body">
                  {item.summary}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-ink/8 pt-3 text-xs text-ink">
                  {item.details.map((detail) => (<li key={detail} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0" style={{ backgroundColor: pillar.accentHex }} aria-hidden="true"/>
                      <span>{detail}</span>
                    </li>))}
                </ul>
              </div>

              {renderAction(item) ? (<div className="mt-5 pt-4 border-t border-ink/8">
                  {renderAction(item)}
                </div>) : null}
              </article>
            </div>);
        })}
      </div>
    </section>);
}
