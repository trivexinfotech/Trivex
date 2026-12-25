"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Clock, MapPin, MessageSquare, Phone } from "lucide-react";
import { CLINIC_DEMO_DATA } from "@/data/demos";

export function ClinicDemo() {
  const [notice, setNotice] = useState(null);

  return (
    <div className="min-h-screen bg-tint text-navy pb-20 sm:pb-12">
      <div className="bg-navy px-4 py-2.5 text-xs text-paper">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4">
          <span>Interactive Concept Demo.</span>
          <Link href="/#work" className="rounded-xl bg-paper px-3 py-1 font-semibold text-navy">
            Back to Site
          </Link>
        </div>
      </div>

      <header className="border-b border-line bg-paper">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-5 sm:px-6">
          <div>
            <p className="text-xs font-semibold text-blue">Fictional Clinic Concept</p>
            <h1 className="text-2xl font-bold text-navy sm:text-3xl">Cedar Valley Family Clinic</h1>
          </div>
          <p className="inline-flex items-center gap-2 text-sm text-body">
            <Clock className="h-4 w-4 text-blue" aria-hidden="true" />
            <span>Mon–Sat · 9:00 AM – 8:00 PM</span>
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 space-y-8">
        {notice ? (
          <div role="status" className="flex items-center justify-between gap-4 rounded-xl border border-line bg-paper p-4 text-sm text-navy">
            <span>{notice}</span>
            <button type="button" onClick={() => setNotice(null)} className="text-xs font-semibold text-blue underline cursor-pointer">
              Dismiss
            </button>
          </div>
        ) : null}

        <section className="grid gap-6 rounded-xl border border-line bg-paper p-6 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-2xl font-bold text-navy sm:text-3xl">
              Friendly neighborhood care with evening hours
            </h2>
            <p className="text-base text-body">
              Sample landing page built for phone visitors coming from Google Search ads.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setNotice("Demo notice: on a live site, this dials the clinic.")}
                className="inline-flex items-center gap-2 rounded-xl bg-blue px-5 py-3 text-sm font-semibold text-paper cursor-pointer"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Reception (Demo)</span>
              </button>
              <button
                type="button"
                onClick={() => setNotice("Demo notice: on a live site, this opens WhatsApp.")}
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-tint px-5 py-3 text-sm font-semibold text-navy cursor-pointer"
              >
                <MessageSquare className="h-4 w-4 text-blue" aria-hidden="true" />
                <span>Message Desk (Demo)</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl border border-line bg-tint p-5 space-y-3">
            <h3 className="text-sm font-bold text-navy">Visitor checklist</h3>
            <ul className="space-y-2 text-sm text-body">
              {CLINIC_DEMO_DATA.trustChecklist.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-blue mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-line bg-paper p-6 space-y-4">
            <h3 className="text-xl font-bold text-navy">Services (Sample)</h3>
            <div className="grid gap-3">
              {CLINIC_DEMO_DATA.services.map((s) => (
                <div key={s.name} className="rounded-xl border border-line bg-tint p-4">
                  <p className="text-sm font-bold text-navy">{s.name}</p>
                  <p className="mt-1 text-xs text-body">{s.note}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-line bg-paper p-6 space-y-4">
            <h3 className="text-xl font-bold text-navy">Hours &amp; address</h3>
            <dl className="space-y-2 text-sm">
              {CLINIC_DEMO_DATA.hours.map((row) => (
                <div key={row.day} className="flex justify-between border-b last:border-b-0 border-line pb-2 last:pb-0">
                  <dt className="text-body">{row.day}</dt>
                  <dd className="font-semibold text-navy">{row.hours}</dd>
                </div>
              ))}
            </dl>
            <p className="flex items-start gap-2 rounded-xl border border-line bg-tint p-3 text-xs text-body">
              <MapPin className="h-4 w-4 text-blue shrink-0" aria-hidden="true" />
              <span>42 Maple Annex Lane, Fictional District</span>
            </p>
          </div>
        </section>
      </main>

      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-2 border-t border-line bg-paper p-3 sm:hidden">
        <button type="button" onClick={() => setNotice("Demo notice: calls the clinic on a live site.")} className="rounded-xl bg-blue py-3 text-xs font-semibold text-paper">
          Call Clinic
        </button>
        <button type="button" onClick={() => setNotice("Demo notice: opens WhatsApp on a live site.")} className="rounded-xl border border-line bg-tint py-3 text-xs font-semibold text-navy">
          Message Desk
        </button>
      </div>
    </div>
  );
}
