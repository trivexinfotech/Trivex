"use client";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionPrimitives";
export function FaqAccordion({ items, heading = "Clear answers before we start", sectionIndex = "08 · FAQ", intro = "Straightforward details on ownership, timelines, phone readiness, monthly care, and how ad billing works.", }) {
    const [openId, setOpenId] = useState(items[0]?.id ?? null);
    return (<section id="faq" aria-labelledby="faq-heading" className="relative z-10 mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-24">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5">
          <SectionHeading
            index={sectionIndex}
            headingId="faq-heading"
            barColorClass="bg-violet"
            title={heading}
            description={intro}
            descriptionClassName="mt-4 text-[16px] leading-relaxed text-body"
          />
        </div>

        <div className="lg:col-span-7 space-y-3">
          {items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-btn-${item.id}`;
            return (<div key={item.id} className="folded-plane chamfer-tr bg-paper overflow-hidden">
                <h3>
                  <button id={buttonId} type="button" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setOpenId(isOpen ? null : item.id)} className="flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left cursor-pointer hover:bg-mist/60 transition-colors">
                    <span className="font-display-wide text-base sm:text-lg font-semibold text-ink">
                      {item.question}
                    </span>
                    <span className={`inline-flex h-7 w-7 shrink-0 items-center justify-center border ${isOpen
                    ? "border-violet bg-violet text-white"
                    : "border-ink/15 bg-mist text-ink"}`} aria-hidden="true">
                      {isOpen ? (<Minus className="h-3.5 w-3.5"/>) : (<Plus className="h-3.5 w-3.5"/>)}
                    </span>
                  </button>
                </h3>

                <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!isOpen} className="border-t border-ink/8 bg-mist/40 px-5 py-4 sm:px-6">
                  <p className="text-[15px] leading-relaxed text-body">
                    {item.answer}
                  </p>
                </div>
              </div>);
        })}
        </div>
      </div>
    </section>);
}
