import Link from "next/link";
export function DemoBanner() {
    return (<div className="bg-[#111827] text-white border-b border-white/15 px-4 py-2.5 text-xs sm:text-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
        <span className="font-medium text-white/90">
          Interactive Concept Demo — Illustrative client layout only
        </span>
        <Link href="/#work" className="shrink-0 bg-white px-3 py-1 text-xs font-semibold text-[#111827] hover:bg-white/90 transition-colors">
          Back to Site
        </Link>
      </div>
    </div>);
}
