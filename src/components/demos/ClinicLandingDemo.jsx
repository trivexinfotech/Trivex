"use client";
import { useState } from "react";
import { Check, Clock, MapPin, MessageSquare, Phone } from "lucide-react";
import { CLINIC_DEMO_DATA } from "@/data/demos";
const { services: CLINIC_SERVICES, trustChecklist: TRUST_CHECKLIST, hours: CLINIC_HOURS } = CLINIC_DEMO_DATA;
export function ClinicLandingDemo() {
    const [notice, setNotice] = useState(null);
    return (<div className="min-h-screen bg-[#F3F8F7] text-[#0F2F30] pb-24 sm:pb-12">
      {/* Independent warm clinical header */}
      <header className="bg-[#0F3D3E] text-white">
        <div className="mx-auto max-w-5xl px-4 py-5 sm:px-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-[#99E2DF]">
              Fictional Clinic Concept · Paid Search Landing Page
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Cedar Valley Family Clinic
            </h1>
          </div>
          <div className="text-xs sm:text-sm text-[#D5F3F1] flex items-center gap-2">
            <Clock className="h-4 w-4 shrink-0" aria-hidden="true"/>
            <span>Mon–Sat · 9:00 AM – 8:00 PM</span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 space-y-8">
        {/* Safe demo notice when buttons are clicked */}
        {notice ? (<div role="status" aria-live="polite" className="border-l-4 border-[#D97706] bg-[#FFFBEB] p-4 text-sm text-[#78350F] flex items-center justify-between gap-4">
            <span>{notice}</span>
            <button type="button" onClick={() => setNotice(null)} className="text-xs font-semibold underline cursor-pointer shrink-0">
              Dismiss
            </button>
          </div>) : null}

        {/* Mobile-first paid search hero */}
        <section className="border border-[#0F3D3E]/15 bg-white p-6 sm:p-8 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="inline-block bg-[#E0F2F1] px-3 py-1 text-xs font-semibold text-[#0F3D3E]">
              Brookside Neighborhood · Fictional Address
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold leading-tight text-[#0F2F30]">
              Friendly neighborhood care with clear evening hours
            </h2>
            <p className="text-base leading-relaxed text-[#3B5B5C]">
              Designed for visitors arriving from Google Search ads: fast load,
              exact clinic hours, clear service list, and one-tap reception
              contact without hunting through menus.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <button type="button" onClick={() => setNotice("Concept demo notice: On a live clinic site, this button opens the clinic phone number.")} className="inline-flex items-center gap-2 bg-[#0F3D3E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#145254] cursor-pointer">
                <Phone className="h-4 w-4" aria-hidden="true"/>
                <span>Call Reception (Demo)</span>
              </button>
              <button type="button" onClick={() => setNotice("Concept demo notice: On a live clinic site, this button opens a pre-filled WhatsApp enquiry.")} className="inline-flex items-center gap-2 bg-[#F59E0B] px-5 py-3 text-sm font-semibold text-[#0F2F30] hover:bg-[#D97706] cursor-pointer">
                <MessageSquare className="h-4 w-4" aria-hidden="true"/>
                <span>Message Desk (Demo)</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 border border-[#0F3D3E]/15 bg-[#F7FBFA] p-5 space-y-3">
            <h3 className="text-sm font-bold text-[#0F3D3E]">
              Visitor trust checklist
            </h3>
            <ul className="space-y-2.5 text-sm text-[#244647]">
              {TRUST_CHECKLIST.map((item) => (<li key={item} className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-[#0D9488] mt-0.5 shrink-0" aria-hidden="true"/>
                  <span>{item}</span>
                </li>))}
            </ul>
          </div>
        </section>

        {/* Services & Hours */}
        <section className="grid gap-6 md:grid-cols-12">
          <div className="md:col-span-7 border border-[#0F3D3E]/15 bg-white p-6">
            <h3 className="text-xl font-bold text-[#0F2F30] mb-4">
              Available clinic services (Sample)
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {CLINIC_SERVICES.map((service) => (<div key={service.name} className="border-l-2 border-[#0D9488] bg-[#F7FBFA] p-4">
                  <p className="text-sm font-bold text-[#0F2F30]">
                    {service.name}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#3B5B5C]">
                    {service.note}
                  </p>
                </div>))}
            </div>
          </div>

          <div className="md:col-span-5 border border-[#0F3D3E]/15 bg-white p-6 space-y-4">
            <h3 className="text-xl font-bold text-[#0F2F30]">
              Clinic hours &amp; location
            </h3>
            <dl className="space-y-2 text-sm">
              {CLINIC_HOURS.map((row) => (<div key={row.day} className="flex justify-between border-b last:border-b-0 border-[#0F3D3E]/10 pb-2 last:pb-0">
                  <dt className="text-[#3B5B5C]">{row.day}</dt>
                  <dd className="font-semibold">{row.hours}</dd>
                </div>))}
            </dl>
            <div className="flex items-start gap-2.5 bg-[#F7FBFA] p-3 text-xs text-[#3B5B5C]">
              <MapPin className="h-4 w-4 text-[#0D9488] shrink-0 mt-0.5" aria-hidden="true"/>
              <span>
                42 Maple Annex Lane, Fictional District (Illustrative sample
                address — no real clinic represented)
              </span>
            </div>
          </div>
        </section>
      </main>

      {/* Mobile sticky call / message bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#0F3D3E]/20 bg-white p-3 sm:hidden">
        <div className="grid grid-cols-2 gap-2.5">
          <button type="button" onClick={() => setNotice("Concept demo notice: On a live clinic site, this sticky bar dials reception.")} className="inline-flex items-center justify-center gap-1.5 bg-[#0F3D3E] py-3 text-xs font-semibold text-white">
            <Phone className="h-3.5 w-3.5" aria-hidden="true"/>
            <span>Call Clinic</span>
          </button>
          <button type="button" onClick={() => setNotice("Concept demo notice: On a live clinic site, this sticky bar opens WhatsApp reception.")} className="inline-flex items-center justify-center gap-1.5 bg-[#F59E0B] py-3 text-xs font-semibold text-[#0F2F30]">
            <MessageSquare className="h-3.5 w-3.5" aria-hidden="true"/>
            <span>Message Desk</span>
          </button>
        </div>
      </div>
    </div>);
}
