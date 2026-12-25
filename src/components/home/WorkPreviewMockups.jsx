import { CheckCircle2, FileCode2, Lock, Newspaper, ShoppingBag, Smartphone } from "lucide-react";
export function WorkPreviewMockup({ id }) {
    switch (id) {
        case "ecommerce-admin":
            return (<div className="border border-ink/10 bg-mist p-3.5 sm:p-4">
          <div className="grid grid-cols-12 gap-3">
            {/* Storefront preview */}
            <div className="col-span-7 bg-paper border border-ink/10 p-3">
              <div className="flex items-center justify-between border-b border-ink/8 pb-2 mb-2.5">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-ink">
                  <ShoppingBag className="h-3 w-3 text-blue" aria-hidden="true"/>
                  Storefront
                </span>
                <span className="bg-frost px-1.5 py-0.5 text-[10px] text-ink">
                  Cart (2)
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="border border-ink/8 p-2 bg-mist/60">
                  <div className="h-9 bg-blue/15 mb-1.5 border border-blue/20"/>
                  <p className="text-[10px] font-semibold text-ink truncate">
                    Copper Valve 12mm
                  </p>
                  <p className="text-[10px] text-blue-ink font-medium">In stock</p>
                </div>
                <div className="border border-ink/8 p-2 bg-mist/60">
                  <div className="h-9 bg-cyan/20 mb-1.5 border border-cyan/30"/>
                  <p className="text-[10px] font-semibold text-ink truncate">
                    Brass Coupling Set
                  </p>
                  <p className="text-[10px] text-blue-ink font-medium">Direct order</p>
                </div>
              </div>
            </div>

            {/* Admin panel preview */}
            <div className="col-span-5 bg-ink text-white p-3">
              <p className="text-[10px] font-semibold text-cyan mb-2">
                Admin queue
              </p>
              <div className="space-y-1.5 text-[10px]">
                <div className="flex items-center justify-between bg-white/8 px-2 py-1">
                  <span>#1042</span>
                  <span className="text-orange">Packed</span>
                </div>
                <div className="flex items-center justify-between bg-white/8 px-2 py-1">
                  <span>#1043</span>
                  <span className="text-cyan">Paid</span>
                </div>
                <div className="flex items-center justify-between bg-white/8 px-2 py-1">
                  <span>Stock sync</span>
                  <span className="text-white/75">Active</span>
                </div>
              </div>
            </div>
          </div>
        </div>);
        case "sales-credit-ledger":
            return (<div className="border border-ink/10 bg-mist p-3.5 sm:p-4">
          <div className="bg-paper border border-ink/10 p-3">
            <div className="flex items-center justify-between border-b border-ink/8 pb-2 mb-2.5">
              <span className="text-[11px] font-semibold text-ink">
                Customer credit &amp; stock ledger
              </span>
              <span className="text-[10px] font-medium text-blue-ink">
                Sample UI
              </span>
            </div>
            <div className="space-y-1.5 text-[11px]">
              {[
                    { account: "Metro Builders", note: "Invoice #408", status: "Balance due", badgeColor: "text-coral bg-coral/10" },
                    { account: "S.K. Traders", note: "Partial payment", status: "Updated", badgeColor: "text-blue-ink bg-blue/10" },
                    { account: "Hilltop Supply", note: "Cement 40 bags", status: "Settled", badgeColor: "text-[#0C7BA0] bg-sky/15" },
                ].map((row) => (<div key={row.account} className="grid grid-cols-12 items-center border border-ink/6 px-2.5 py-1.5">
                  <span className="col-span-5 font-medium text-ink truncate">
                    {row.account}
                  </span>
                  <span className="col-span-4 text-[10px] text-body truncate">
                    {row.note}
                  </span>
                  <span className={`col-span-3 text-right px-1.5 py-0.5 text-[10px] font-semibold ${row.badgeColor}`}>
                    {row.status}
                  </span>
                </div>))}
            </div>
          </div>
        </div>);
        case "web-app-seo-engineering":
            return (<div className="border border-ink/10 bg-mist p-3.5 sm:p-4">
          <div className="bg-paper border border-ink/10 p-3 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-ink">
                <FileCode2 className="h-3.5 w-3.5 text-violet" aria-hidden="true"/>
                Semantic page &amp; schema check
              </span>
              <span className="h-2 w-10 bg-violet/70"/>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[10px]">
              <div className="border-l-2 border-violet bg-mist px-2.5 py-1.5 text-ink">
                &lt;h1&gt; Clear service heading
              </div>
              <div className="border-l-2 border-blue bg-mist px-2.5 py-1.5 text-ink">
                LocalBusiness JSON-LD
              </div>
              <div className="border-l-2 border-cyan bg-mist px-2.5 py-1.5 text-ink">
                Canonical + Sitemap
              </div>
              <div className="border-l-2 border-coral bg-mist px-2.5 py-1.5 text-ink">
                Phone-first layout
              </div>
            </div>
          </div>
        </div>);
        case "browser-tool-extension":
            return (<div className="border border-ink/10 bg-mist p-3.5 sm:p-4">
          <div className="bg-paper border border-ink/10 p-3">
            <div className="flex items-center justify-between border-b border-ink/8 pb-2 mb-2.5">
              <div className="flex items-center gap-1.5">
                <Lock className="h-3 w-3 text-[#0C7BA0]" aria-hidden="true"/>
                <span className="text-[11px] font-semibold text-ink">
                  Extension Popup · 320px
                </span>
              </div>
              <span className="bg-sky/20 px-1.5 py-0.5 text-[10px] font-semibold text-[#0C7BA0]">
                Active tab
              </span>
            </div>
            <div className="flex items-center justify-between border border-ink/8 bg-mist px-2.5 py-2 text-[11px] mb-2">
              <span className="text-ink font-medium">Auto-fill SKU pricing</span>
              <span className="h-4 w-7 bg-blue flex items-center justify-end p-0.5">
                <span className="h-3 w-3 bg-white"/>
              </span>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-body">
              <CheckCircle2 className="h-3.5 w-3.5 text-blue shrink-0" aria-hidden="true"/>
              <span>Exports clean CSV row from supplier portal</span>
            </div>
          </div>
        </div>);
        case "news-portal-demo":
            return (<div className="border border-ink/10 bg-[#FAF7F2] p-3.5 sm:p-4">
          <div className="border border-ink/15 bg-white p-3">
            <div className="border-b-2 border-ink pb-1.5 mb-2 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-ink">
                <Newspaper className="h-3.5 w-3.5 text-coral" aria-hidden="true"/>
                THE HARBOR DISPATCH
              </span>
              <span className="border border-dashed border-coral px-1.5 py-0.5 text-[9px] font-semibold text-coral">
                Leaderboard Slot
              </span>
            </div>
            <div className="grid grid-cols-12 gap-2">
              <div className="col-span-7 space-y-1.5">
                <div className="h-2.5 w-full bg-ink/80"/>
                <div className="h-2 w-4/5 bg-ink/35"/>
                <div className="h-2 w-3/5 bg-ink/20"/>
              </div>
              <div className="col-span-5 border border-dashed border-coral bg-coral/8 p-2 flex flex-col items-center justify-center text-center">
                <span className="text-[9px] font-semibold text-coral">
                  Sponsor Box
                </span>
                <span className="text-[9px] text-body">300×250</span>
              </div>
            </div>
          </div>
        </div>);
        case "clinic-landing-demo":
        default:
            return (<div className="border border-ink/10 bg-[#F3F8F7] p-3.5 sm:p-4">
          <div className="mx-auto max-w-md border border-ink/12 bg-white p-3">
            <div className="flex items-center justify-between border-b border-ink/8 pb-2 mb-2.5">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-ink">
                <Smartphone className="h-3.5 w-3.5 text-blue" aria-hidden="true"/>
                Mobile Search Landing View
              </span>
              <span className="text-[10px] font-medium text-[#0C7BA0]">
                Open Mon–Sat
              </span>
            </div>
            <p className="text-xs font-bold text-ink">
              Cedar Valley Family Clinic
            </p>
            <p className="mt-1 text-[11px] text-body">
              Clear hours, service checklist, directions &amp; sticky call/message bar.
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              <span className="bg-ink text-white py-1.5 text-center text-[10px] font-semibold">
                Call Clinic
              </span>
              <span className="bg-orange text-ink py-1.5 text-center text-[10px] font-semibold">
                WhatsApp Desk
              </span>
            </div>
          </div>
        </div>);
    }
}
