"use client";
import { useState } from "react";
import { Monitor, Smartphone } from "lucide-react";
export function ResponsiveReflowDemo() {
    const [widthPx, setWidthPx] = useState(760);
    const isCompact = widthPx < 520;
    return (<div className="folded-plane chamfer-tr-lg bg-paper p-5 sm:p-7">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-ink/10 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-ink">
            Interactive viewport demo
          </p>
          <p className="text-sm font-semibold text-ink">
            Drag to preview how one layout reflows from desktop to phone
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button type="button" onClick={() => setWidthPx(360)} className={`inline-flex items-center gap-1.5 border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${isCompact
            ? "border-blue bg-blue text-white"
            : "border-ink/15 bg-mist text-ink"}`}>
            <Smartphone className="h-3.5 w-3.5" aria-hidden="true"/>
            <span>Phone</span>
          </button>
          <button type="button" onClick={() => setWidthPx(820)} className={`inline-flex items-center gap-1.5 border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${!isCompact
            ? "border-blue bg-blue text-white"
            : "border-ink/15 bg-mist text-ink"}`}>
            <Monitor className="h-3.5 w-3.5" aria-hidden="true"/>
            <span>Desktop</span>
          </button>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-4">
        <label htmlFor="reflow-slider" className="text-xs font-semibold text-body shrink-0">
          Preview width: <span className="text-ink font-mono">{widthPx}px</span>
        </label>
        <input id="reflow-slider" type="range" min={320} max={880} step={10} value={widthPx} onChange={(e) => setWidthPx(Number(e.target.value))} className="w-full accent-blue cursor-ew-resize"/>
      </div>

      <div className="mt-5 overflow-x-auto bg-frost/80 border border-ink/10 p-4 flex justify-center">
        <div style={{ width: `${widthPx}px`, maxWidth: "100%" }} className="bg-paper border border-ink/15 shadow-sm transition-[width] duration-150 overflow-hidden">
          {/* Sample simulated header */}
          <div className="flex items-center justify-between border-b border-ink/10 px-4 py-2.5 bg-mist">
            <span className="font-display-wide text-xs font-bold text-ink">
              ALDER SUPPLY CO.
            </span>
            {isCompact ? (<span className="border border-ink/20 px-2 py-0.5 text-[10px] font-semibold text-ink">
                Menu
              </span>) : (<div className="flex items-center gap-4 text-[11px] text-body">
                <span>Catalog</span>
                <span>Wholesale</span>
                <span className="bg-orange px-2.5 py-1 font-semibold text-ink">
                  Order on WhatsApp
                </span>
              </div>)}
          </div>

          {/* Sample simulated body */}
          <div className={`p-4 grid gap-4 ${isCompact ? "grid-cols-1" : "grid-cols-12 items-center"}`}>
            <div className={isCompact ? "" : "col-span-7"}>
              <p className="font-display-wide text-base font-bold text-ink leading-snug">
                Building hardware &amp; electrical parts ready for dispatch
              </p>
              <p className="mt-1.5 text-xs text-body leading-relaxed">
                Check live stock, browse trade rates, and message our counter
                directly from your phone.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="bg-ink text-white px-3 py-1.5 text-[11px] font-semibold">
                  Browse products
                </span>
                <span className="border border-ink/20 px-3 py-1.5 text-[11px] font-semibold text-ink">
                  Credit ledger
                </span>
              </div>
            </div>

            <div className={`${isCompact ? "" : "col-span-5"} grid grid-cols-2 gap-2`}>
              <div className="border border-ink/10 bg-mist p-2.5">
                <div className="h-8 bg-blue/15 mb-1.5"/>
                <p className="text-[11px] font-semibold text-ink">Pipes &amp; valves</p>
              </div>
              <div className="border border-ink/10 bg-mist p-2.5">
                <div className="h-8 bg-cyan/20 mb-1.5"/>
                <p className="text-[11px] font-semibold text-ink">Power tools</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>);
}
