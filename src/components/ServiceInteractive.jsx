"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { CARE_BOARD_TABS, SEO_CHECKLIST_ITEMS } from "@/data/services";

// Simple static interactive panels (no animation libraries)
export function ServiceInteractive({ slug }) {
  const [widthPx, setWidthPx] = useState(680);
  const [checked, setChecked] = useState([SEO_CHECKLIST_ITEMS[0], SEO_CHECKLIST_ITEMS[1]]);
  const [adsMode, setAdsMode] = useState("buy");
  const [careTab, setCareTab] = useState(CARE_BOARD_TABS[0].id);

  if (slug === "website-development") {
    const narrow = widthPx < 500;
    return (
      <div className="rounded-xl border border-line bg-paper p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label htmlFor="width-range" className="text-sm font-semibold text-navy">
            Width: {widthPx}px
          </label>
          <div className="flex gap-2">
            <button type="button" onClick={() => setWidthPx(360)} className={`rounded-xl px-3 py-1.5 text-xs font-semibold cursor-pointer ${narrow ? "bg-blue text-paper" : "border border-line text-navy"}`}>Phone</button>
            <button type="button" onClick={() => setWidthPx(680)} className={`rounded-xl px-3 py-1.5 text-xs font-semibold cursor-pointer ${!narrow ? "bg-blue text-paper" : "border border-line text-navy"}`}>Desktop</button>
          </div>
        </div>
        <input id="width-range" type="range" min={320} max={760} step={20} value={widthPx} onChange={(e) => setWidthPx(Number(e.target.value))} className="w-full accent-blue" />
        <div className="overflow-x-auto rounded-xl border border-line bg-tint p-4 flex justify-center">
          <div style={{ width: `${widthPx}px`, maxWidth: "100%" }} className="rounded-xl border border-line bg-paper p-4">
            <p className="text-sm font-bold text-navy">Alder Hardware Store</p>
            <div className={`mt-3 grid gap-3 ${narrow ? "grid-cols-1" : "grid-cols-2"}`}>
              <div className="rounded-xl border border-line bg-tint p-3 text-xs text-navy">Product catalog &amp; stock</div>
              <div className="rounded-xl border border-line bg-tint p-3 text-xs text-navy">Direct WhatsApp order</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "seo-local-growth") {
    const score = Math.round((checked.length / SEO_CHECKLIST_ITEMS.length) * 100);
    const toggle = (item) =>
      setChecked((prev) => (prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]));

    return (
      <div className="grid gap-6 md:grid-cols-2 rounded-xl border border-line bg-paper p-5 sm:p-6">
        <div className="space-y-2">
          {SEO_CHECKLIST_ITEMS.map((item) => {
            const on = checked.includes(item);
            return (
              <label key={item} className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-line bg-tint p-3 text-sm text-navy">
                <input type="checkbox" checked={on} onChange={() => toggle(item)} className="mt-1 h-4 w-4 accent-blue" />
                <span>{item}</span>
              </label>
            );
          })}
        </div>
        <div className="rounded-xl border border-line bg-tint p-5 flex flex-col justify-between">
          <div>
            <p className="text-sm font-semibold text-navy">Listing completeness: {score}%</p>
            <div className="mt-2 h-2.5 w-full rounded-xl bg-paper border border-line overflow-hidden">
              <div className="h-full bg-blue" style={{ width: `${score}%` }} />
            </div>
            <p className="mt-4 text-sm text-body">
              Complete details help Google match your business to local searches—without false rank promises.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "google-ads-and-monetization") {
    const cards =
      adsMode === "buy"
        ? [
            { step: "1. Your ads", text: "Show on Google Search and social feeds nearby." },
            { step: "2. Landing page", text: "Clear offer, hours, and WhatsApp button." },
            { step: "3. Real leads", text: "Tracked calls, messages, and enquiries." },
          ]
        : [
            { step: "1. Daily readers", text: "People visit your news portal or local blog." },
            { step: "2. Clean ad slots", text: "Fixed AdSense and 300x250 sponsor boxes." },
            { step: "3. Site income", text: "Earn from network clicks and local sponsors." },
          ];
    return (
      <div className="rounded-xl border border-line bg-paper p-5 sm:p-6 space-y-5">
        <div className="inline-flex flex-wrap gap-2 rounded-xl border border-line bg-tint p-1.5">
          <button type="button" onClick={() => setAdsMode("buy")} className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold cursor-pointer ${adsMode === "buy" ? "bg-blue text-paper" : "text-navy"}`}>
            You pay to reach customers
          </button>
          <button type="button" onClick={() => setAdsMode("earn")} className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold cursor-pointer ${adsMode === "earn" ? "bg-blue text-paper" : "text-navy"}`}>
            Advertisers pay to appear on your site
          </button>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {cards.map((c) => (
            <div key={c.step} className="rounded-xl border border-line bg-tint p-4">
              <p className="text-sm font-bold text-navy">{c.step}</p>
              <p className="mt-1 text-sm text-body">{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const activeCare = CARE_BOARD_TABS.find((t) => t.id === careTab) || CARE_BOARD_TABS[0];
  return (
    <div className="rounded-xl border border-line bg-paper p-5 sm:p-6 space-y-5">
      <div className="inline-flex flex-wrap gap-2 rounded-xl border border-line bg-tint p-1.5">
        {CARE_BOARD_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setCareTab(tab.id)}
            className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold cursor-pointer ${careTab === tab.id ? "bg-blue text-paper" : "text-navy"}`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {activeCare.items.map((item) => (
          <div key={item} className="flex items-start gap-2.5 rounded-xl border border-line bg-tint p-4 text-sm text-navy">
            <Check className="h-4 w-4 text-blue mt-0.5 shrink-0" aria-hidden="true" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
