"use client";
import { useState } from "react";
import { Eye, Pause, Play, Share2, Check } from "lucide-react";
import { NEWS_DEMO_DATA } from "@/data/demos";
const { tickerItems: TICKER_ITEMS, articles: ARTICLES, notices: NOTICES } = NEWS_DEMO_DATA;
export function NewsPortalDemo() {
    const [showAdZones, setShowAdZones] = useState(false);
    const [tickerPaused, setTickerPaused] = useState(false);
    const [tickerIndex, setTickerIndex] = useState(0);
    const [sharedId, setSharedId] = useState(null);
    async function handleShare(articleId, headline) {
        const shareUrl = typeof window !== "undefined" ? `${window.location.href}#${articleId}` : "";
        try {
            if (typeof navigator !== "undefined" && navigator.share) {
                await navigator.share({ title: headline, url: shareUrl });
            }
            else if (typeof navigator !== "undefined" && navigator.clipboard) {
                await navigator.clipboard.writeText(`${headline} — ${shareUrl}`);
            }
            setSharedId(articleId);
            window.setTimeout(() => setSharedId(null), 2200);
        }
        catch {
            setSharedId(articleId);
            window.setTimeout(() => setSharedId(null), 2200);
        }
    }
    return (<div className="min-h-screen bg-[#FAF7F2] text-[#1C1917] font-sans">
      {/* Independent broadsheet masthead */}
      <header className="border-b-4 border-[#1C1917] bg-[#FFFDF9]">
        <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold text-[#991B1B]">
                Fictional Local Broadsheet Demo · Harborview
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1C1917] font-serif">
                The Harbor Dispatch
              </h1>
            </div>

            <button type="button" aria-pressed={showAdZones} onClick={() => setShowAdZones((prev) => !prev)} className={`inline-flex items-center gap-2 border px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer self-start sm:self-auto ${showAdZones
            ? "border-[#991B1B] bg-[#991B1B] text-white"
            : "border-[#1C1917] bg-white text-[#1C1917] hover:bg-[#F3EFE6]"}`}>
              <Eye className="h-4 w-4" aria-hidden="true"/>
              <span>{showAdZones ? "Hide ad zones" : "Show ad zones"}</span>
            </button>
          </div>
        </div>

        {/* Pausable breaking ticker */}
        <div className="border-t border-[#1C1917]/15 bg-[#1C1917] text-[#FAF7F2]">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2 sm:px-6">
            <div className="flex items-center gap-3 min-w-0">
              <span className="shrink-0 bg-[#DC2626] px-2 py-0.5 text-[11px] font-bold text-white">
                Bulletin
              </span>
              <p className="truncate text-xs sm:text-sm">
                {TICKER_ITEMS[tickerIndex]}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button type="button" onClick={() => setTickerIndex((i) => (i + 1) % TICKER_ITEMS.length)} className="border border-white/25 px-2 py-1 text-[11px] hover:bg-white/10 cursor-pointer">
                Next
              </button>
              <button type="button" aria-label={tickerPaused ? "Resume bulletin ticker" : "Pause bulletin ticker"} onClick={() => setTickerPaused((p) => !p)} className="inline-flex items-center gap-1 border border-white/25 px-2.5 py-1 text-[11px] hover:bg-white/10 cursor-pointer">
                {tickerPaused ? (<>
                    <Play className="h-3 w-3" aria-hidden="true"/>
                    <span>Resume</span>
                  </>) : (<>
                    <Pause className="h-3 w-3" aria-hidden="true"/>
                    <span>Pause</span>
                  </>)}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-8">
        {/* Top Leaderboard Sponsor Slot */}
        <section aria-label="Top leaderboard sponsor slot" className={`border-2 p-4 text-center transition-all ${showAdZones
            ? "border-[#DC2626] bg-[#FEE2E2] ring-2 ring-[#DC2626]/30"
            : "border-dashed border-[#1C1917]/25 bg-[#F4EFE6]"}`}>
          <p className="text-[11px] font-semibold text-[#991B1B]">
            {showAdZones
            ? "SELLABLE ZONE #1 — Top Leaderboard Sponsor Slot (728×90 / Mobile 320×100)"
            : "Leaderboard Sponsor Slot"}
          </p>
          <p className="mt-1 text-sm font-semibold text-[#1C1917]">
            Fictional Local Sponsor Banner — Fixed-rate monthly placement above the fold
          </p>
        </section>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Editorial articles */}
          <div className="lg:col-span-8 space-y-6">
            {ARTICLES.map((article, idx) => (<article key={article.id} id={article.id} className="border border-[#1C1917]/15 bg-white p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="bg-[#F3EFE6] px-2.5 py-0.5 text-xs font-semibold text-[#7C2D12]">
                    Sample article · {article.section}
                  </span>
                  <span className="text-xs text-[#57534E]">{article.time}</span>
                </div>

                <h2 className={`font-serif font-bold text-[#1C1917] leading-snug ${idx === 0 ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"}`}>
                  {article.headline}
                </h2>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#44403C]">
                  {article.excerpt}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#1C1917]/10 pt-3">
                  <span className="text-xs text-[#57534E]">{article.author}</span>
                  <button type="button" onClick={() => handleShare(article.id, article.headline)} className="inline-flex items-center gap-1.5 border border-[#1C1917]/20 px-3 py-1.5 text-xs font-semibold text-[#1C1917] hover:bg-[#F3EFE6] cursor-pointer">
                    {sharedId === article.id ? (<>
                        <Check className="h-3.5 w-3.5 text-[#15803D]" aria-hidden="true"/>
                        <span>Link copied</span>
                      </>) : (<>
                        <Share2 className="h-3.5 w-3.5" aria-hidden="true"/>
                        <span>Share story</span>
                      </>)}
                  </button>
                </div>

                {/* Inline mid-feed zone after first story */}
                {idx === 0 && showAdZones ? (<div className="mt-5 border-2 border-[#DC2626] bg-[#FEE2E2] p-3 text-center">
                    <p className="text-xs font-bold text-[#991B1B]">
                      SELLABLE ZONE #2 — In-Feed Display / AdSense Responsive Unit
                    </p>
                  </div>) : null}
              </article>))}
          </div>

          {/* Sidebar with 300x250 sponsor boxes */}
          <aside className="lg:col-span-4 space-y-6">
            <div className={`mx-auto flex h-[250px] w-full max-w-[300px] flex-col items-center justify-center border-2 p-5 text-center transition-all ${showAdZones
            ? "border-[#DC2626] bg-[#FEE2E2] ring-2 ring-[#DC2626]/30"
            : "border-dashed border-[#1C1917]/30 bg-white"}`}>
              <span className="text-xs font-bold text-[#991B1B]">
                Sponsor Ad Slot, 300×250
              </span>
              <p className="mt-2 text-xs text-[#44403C]">
                {showAdZones
            ? "SELLABLE ZONE #3 — High-visibility sidebar box for direct local advertisers or AdSense."
            : "Reserved 300×250 unit prevents layout shifts while stories load."}
              </p>
            </div>

            <div className="border border-[#1C1917]/15 bg-white p-5 space-y-3">
              <h3 className="font-serif text-lg font-bold text-[#1C1917]">
                Local Notices (Sample)
              </h3>
              <ul className="space-y-2.5 text-xs text-[#44403C]">
                {NOTICES.map((notice) => (<li key={notice} className="border-b last:border-b-0 border-[#1C1917]/10 pb-2 last:pb-0">
                    {notice}
                  </li>))}
              </ul>
            </div>

            <div className={`mx-auto flex h-[250px] w-full max-w-[300px] flex-col items-center justify-center border-2 p-5 text-center transition-all ${showAdZones
            ? "border-[#DC2626] bg-[#FEE2E2] ring-2 ring-[#DC2626]/30"
            : "border-dashed border-[#1C1917]/30 bg-white"}`}>
              <span className="text-xs font-bold text-[#991B1B]">
                Sponsor Ad Slot, 300×250
              </span>
              <p className="mt-2 text-xs text-[#44403C]">
                {showAdZones
            ? "SELLABLE ZONE #4 — Secondary sidebar sponsor box or sticky desktop unit."
            : "Direct sponsor slot — bookable weekly or monthly."}
              </p>
            </div>
          </aside>
        </div>
      </main>
    </div>);
}
