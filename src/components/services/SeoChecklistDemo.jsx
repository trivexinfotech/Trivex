"use client";
import { useState } from "react";
import { Check, Search } from "lucide-react";
import { SEO_CHECKLIST } from "@/data/content";
export function SeoChecklistDemo() {
    const [checkedIds, setCheckedIds] = useState(["title", "gbp"]);
    function toggleItem(id) {
        setCheckedIds((prev) => prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]);
    }
    const percent = Math.round((checkedIds.length / SEO_CHECKLIST.length) * 100);
    return (<div className="folded-plane chamfer-tr-lg bg-paper p-5 sm:p-7">
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-2.5">
          <p className="text-xs font-semibold text-violet mb-2">
            Interactive listing completeness checklist
          </p>
          {SEO_CHECKLIST.map((item) => {
            const active = checkedIds.includes(item.id);
            return (<button key={item.id} type="button" aria-pressed={active} onClick={() => toggleItem(item.id)} className={`w-full flex items-start gap-3 border p-3.5 text-left transition-colors cursor-pointer ${active
                    ? "border-violet bg-[#F6EEFF]/60"
                    : "border-ink/12 bg-paper hover:bg-mist"}`}>
                <span className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center border ${active
                    ? "border-violet bg-violet text-white"
                    : "border-ink/25 bg-paper"}`}>
                  {active ? <Check className="h-3.5 w-3.5" aria-hidden="true"/> : null}
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink">{item.label}</p>
                  <p className="mt-0.5 text-xs text-body">{item.detail}</p>
                </div>
              </button>);
        })}
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between border border-ink/12 bg-mist p-5">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-ink">
                Listing completeness
              </span>
              <span className="font-display-wide text-lg font-bold text-violet">
                {percent}%
              </span>
            </div>
            <div className="h-2 w-full bg-paper border border-ink/10 overflow-hidden mb-5">
              <div className="h-full bg-violet transition-[width] duration-300" style={{ width: `${percent}%` }}/>
            </div>

            <div className="border border-ink/10 bg-paper p-4 space-y-2">
              <div className="flex items-center gap-2 border border-ink/10 bg-frost px-2.5 py-1.5 text-xs text-body">
                <Search className="h-3.5 w-3.5 text-violet shrink-0" aria-hidden="true"/>
                <span>hardware &amp; tools · your city</span>
              </div>
              <p className="text-[11px] font-medium text-blue-ink pt-1">
                samplebusiness.example
              </p>
              <p className="text-sm font-bold text-ink leading-snug">
                {checkedIds.includes("title")
            ? "Alder Supply Co. — Building Hardware & Trade Tools"
            : "Home | Sample Business"}
              </p>
              <p className="text-xs text-body leading-relaxed">
                {checkedIds.includes("gbp")
            ? "Open Mon–Sat 8:00 AM–7:30 PM · Direct phone & WhatsApp order desk."
            : "Hours and local service details incomplete."}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-2">
                {checkedIds.includes("schema") ? (<span className="bg-[#F6EEFF] px-2 py-0.5 text-[10px] font-semibold text-violet">
                    Schema active
                  </span>) : null}
                {checkedIds.includes("mobile") ? (<span className="bg-[#EFF5FF] px-2 py-0.5 text-[10px] font-semibold text-blue-ink">
                    Mobile ready
                  </span>) : null}
                {checkedIds.includes("social-hub") ? (<span className="bg-frost px-2 py-0.5 text-[10px] font-semibold text-ink">
                    Social landing linked
                  </span>) : null}
              </div>
            </div>
          </div>

          <p className="mt-4 text-[11px] leading-relaxed text-body">
            Completeness reflects clean technical and profile setup—never
            fabricated ranking promises.
          </p>
        </div>
      </div>
    </div>);
}
