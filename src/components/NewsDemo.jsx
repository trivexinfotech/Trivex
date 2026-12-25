"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Eye, Pause, Play, Share2 } from "lucide-react";
import { NEWS_DEMO_DATA } from "@/data/demos";

export function NewsDemo() {
  const [showAdZones, setShowAdZones] = useState(false);
  const [paused, setPaused] = useState(false);
  const [tickerIdx, setTickerIdx] = useState(0);
  const [sharedId, setSharedId] = useState(null);

  async function handleShare(id, headline) {
    try {
      if (navigator.share) await navigator.share({ title: headline, url: window.location.href });
      else if (navigator.clipboard) await navigator.clipboard.writeText(`${headline} — ${window.location.href}`);
    } catch {
      // ignore cancelled share
    }
    setSharedId(id);
    window.setTimeout(() => setSharedId(null), 2000);
  }

  return (
    <div className="min-h-screen bg-paper text-navy">
      <div className="bg-navy px-4 py-2.5 text-xs text-paper">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <span>Interactive Concept Demo.</span>
          <Link href="/#work" className="rounded-xl bg-paper px-3 py-1 font-semibold text-navy">
            Back to Site
          </Link>
        </div>
      </div>

      <header className="border-b border-line bg-paper">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-6 sm:px-6">
          <div>
            <p className="text-xs font-semibold text-blue">Fictional Local News Demo</p>
            <h1 className="text-3xl font-bold text-navy">The Harbor Dispatch</h1>
          </div>
          <button
            type="button"
            onClick={() => setShowAdZones(!showAdZones)}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold cursor-pointer ${
              showAdZones ? "bg-blue text-paper" : "border border-line bg-tint text-navy"
            }`}
          >
            <Eye className="h-4 w-4" aria-hidden="true" />
            <span>{showAdZones ? "Hide ad zones" : "Show ad zones"}</span>
          </button>
        </div>

        <div className="bg-navy text-paper">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 text-xs sm:text-sm">
            <p className="truncate">{NEWS_DEMO_DATA.tickerItems[tickerIdx]}</p>
            <div className="flex shrink-0 gap-2">
              <button type="button" onClick={() => setTickerIdx((i) => (i + 1) % NEWS_DEMO_DATA.tickerItems.length)} className="rounded-xl border border-paper/30 px-2.5 py-1 text-xs cursor-pointer">
                Next
              </button>
              <button type="button" onClick={() => setPaused(!paused)} className="inline-flex items-center gap-1 rounded-xl border border-paper/30 px-2.5 py-1 text-xs cursor-pointer">
                {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
                <span>{paused ? "Resume" : "Pause"}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-8">
        <div className={`rounded-xl border p-4 text-center text-sm ${showAdZones ? "border-blue bg-tint" : "border-dashed border-line bg-tint"}`}>
          <p className="text-xs font-semibold text-blue">
            {showAdZones ? "SELLABLE ZONE #1 — Top Leaderboard Sponsor Slot" : "Top Leaderboard Sponsor Slot"}
          </p>
          <p className="mt-1 font-semibold text-navy">Fictional Local Sponsor Banner</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-6">
            {NEWS_DEMO_DATA.articles.map((article) => (
              <article key={article.id} className="rounded-xl border border-line bg-paper p-6">
                <span className="rounded-xl bg-tint px-2.5 py-1 text-xs font-semibold text-blue">
                  Sample article · {article.section}
                </span>
                <h2 className="mt-3 text-2xl font-bold text-navy">{article.headline}</h2>
                <p className="mt-2 text-sm text-body">{article.excerpt}</p>
                <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-xs text-body">
                  <span>{article.author}</span>
                  <button
                    type="button"
                    onClick={() => handleShare(article.id, article.headline)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-line px-3 py-1.5 font-semibold text-navy cursor-pointer"
                  >
                    {sharedId === article.id ? <Check className="h-3.5 w-3.5 text-blue" /> : <Share2 className="h-3.5 w-3.5" />}
                    <span>{sharedId === article.id ? "Link copied" : "Share"}</span>
                  </button>
                </div>
              </article>
            ))}
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className={`mx-auto flex h-[250px] w-full max-w-[300px] flex-col items-center justify-center rounded-xl border p-5 text-center ${showAdZones ? "border-blue bg-tint" : "border-dashed border-line bg-tint"}`}>
              <p className="text-xs font-bold text-blue">Sponsor Ad Slot, 300x250</p>
              <p className="mt-2 text-xs text-body">
                {showAdZones ? "SELLABLE ZONE #2 — Sidebar Sponsor Box" : "Fixed-size sidebar box."}
              </p>
            </div>
            <div className="rounded-xl border border-line bg-paper p-5">
              <h3 className="text-base font-bold text-navy mb-3">Local Notices (Sample)</h3>
              <ul className="space-y-2 text-xs text-body">
                {NEWS_DEMO_DATA.notices.map((n) => (
                  <li key={n} className="border-b last:border-b-0 border-line pb-2 last:pb-0">{n}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
