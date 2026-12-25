"use client";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
export function AdsFlowDemo() {
    const [mode, setMode] = useState("acquire");
    const prefersReducedMotion = useReducedMotion();
    const isAcquire = mode === "acquire";
    return (<div className="chamfer-tr-lg bg-ink text-white border border-white/15 p-5 sm:p-7 shadow-xl">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-white/12 pb-5">
        <div>
          <p className="text-xs font-semibold text-orange">
            Interactive flow diagram
          </p>
          <p className="text-sm text-white/80 mt-0.5">
            Switch between buying ads for leads and selling ad space on your site
          </p>
        </div>

        <Tabs value={mode} onValueChange={setMode}>
          <TabsList
            aria-label="Ad value direction"
            className="border-0 bg-white/8 p-1.5"
          >
            <TabsTrigger
              value="acquire"
              className="px-3 py-1.5 text-xs text-white/80 hover:bg-white/10 hover:text-white data-[state=active]:bg-orange data-[state=active]:text-ink"
            >
              You pay to reach customers
            </TabsTrigger>
            <TabsTrigger
              value="monetize"
              className="px-3 py-1.5 text-xs text-white/80 hover:bg-white/10 hover:text-white data-[state=active]:bg-cyan data-[state=active]:text-ink"
            >
              Advertisers pay to appear on your site
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Animated SVG flow diagram */}
      <div className="mt-6 grid gap-4 md:grid-cols-11 md:items-center">
        <div className="md:col-span-3 folded-plane-navy p-4">
          <p className="text-[11px] font-semibold text-orange mb-1">
            {isAcquire ? "1. Your campaign" : "1. Local readers"}
          </p>
          <p className="text-sm font-bold text-white">
            {isAcquire
            ? "Google Search & social creatives"
            : "Visitors reading articles & guides"}
          </p>
          <p className="mt-1.5 text-xs text-white/70">
            {isAcquire
            ? "Targeted to nearby buyers searching what you sell."
            : "Fast mobile pages keep readers moving across stories."}
          </p>
        </div>

        <div className="md:col-span-1 flex justify-center py-1">
          <svg viewBox="0 0 64 24" className="h-6 w-12 rotate-90 md:rotate-0" fill="none" aria-hidden="true">
            <path d="M2 12 L58 12" stroke="rgba(255,255,255,0.22)" strokeWidth="2"/>
            {prefersReducedMotion ? (<path d="M2 12 L58 12" stroke={isAcquire ? "#FF9E52" : "#0EF3F8"} strokeWidth="2.5"/>) : (<motion.path key={`${mode}-1`} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, ease: "easeOut" }} d="M2 12 L58 12" stroke={isAcquire ? "#FF9E52" : "#0EF3F8"} strokeWidth="2.5"/>)}
          </svg>
        </div>

        <div className="md:col-span-3 folded-plane-navy p-4 border-coral/40">
          <p className="text-[11px] font-semibold text-cyan mb-1">
            {isAcquire ? "2. Focused landing page" : "2. Clean ad zones"}
          </p>
          <p className="text-sm font-bold text-white">
            {isAcquire
            ? "Clear offer, hours & direct enquiry"
            : "AdSense + direct 300×250 sponsor slots"}
          </p>
          <p className="mt-1.5 text-xs text-white/70">
            {isAcquire
            ? "Built to convert clicks into calls or WhatsApp chats."
            : "Reserved fixed slots prevent layout shifts while reading."}
          </p>
        </div>

        <div className="md:col-span-1 flex justify-center py-1">
          <svg viewBox="0 0 64 24" className="h-6 w-12 rotate-90 md:rotate-0" fill="none" aria-hidden="true">
            <path d="M2 12 L58 12" stroke="rgba(255,255,255,0.22)" strokeWidth="2"/>
            {prefersReducedMotion ? (<path d="M2 12 L58 12" stroke={isAcquire ? "#FE517C" : "#337EF2"} strokeWidth="2.5"/>) : (<motion.path key={`${mode}-2`} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }} d="M2 12 L58 12" stroke={isAcquire ? "#FE517C" : "#337EF2"} strokeWidth="2.5"/>)}
          </svg>
        </div>

        <div className="md:col-span-3 folded-plane-navy p-4">
          <p className="text-[11px] font-semibold text-orange mb-1">
            {isAcquire ? "3. Tracked enquiries" : "3. Earned ad revenue"}
          </p>
          <p className="text-sm font-bold text-white">
            {isAcquire
            ? "Calls, WhatsApp & form leads"
            : "Network payouts + direct sponsor bookings"}
          </p>
          <p className="mt-1.5 text-xs text-white/70">
            {isAcquire
            ? "Ad budget paid straight to Google/Meta; clear reporting."
            : "Sell local banner placements directly with clear slot maps."}
          </p>
        </div>
      </div>
    </div>);
}
