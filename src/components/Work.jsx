"use client";

import { useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { WORK_ITEMS } from "@/data/home";

const TABS = [
  { id: "all", label: "All" },
  { id: "builds", label: "Sample builds" },
  { id: "demos", label: "Concept demos" },
];

export function Work() {
  const [filter, setFilter] = useState("all");
  const visibleItems = WORK_ITEMS.filter((item) =>
    filter === "all" ? true : item.category === filter
  );

  return (
    <section id="work" className="bg-tint py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold text-navy sm:text-4xl">Work and demos</h2>
            <p className="mt-3 text-base text-body">
              Sample builds, tools, and interactive demos you can open right now.
            </p>
          </div>

          <div className="inline-flex flex-wrap gap-2 rounded-xl border border-line bg-paper p-1.5 self-start">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold cursor-pointer ${
                  filter === tab.id ? "bg-blue text-paper" : "text-body hover:text-navy"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-line bg-paper p-6"
            >
              <div>
                <span className="inline-block rounded-xl bg-tint px-3 py-1 text-xs font-semibold text-blue">
                  {item.badge}
                </span>

                <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-line bg-tint p-3 text-xs">
                  <span className="font-semibold text-navy truncate">{item.previewLeft}</span>
                  <span className="rounded-xl border border-line bg-paper px-2.5 py-1 font-semibold text-blue shrink-0">
                    {item.previewRight}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm text-body">{item.summary}</p>
              </div>

              {item.useEcommerceConfigUrl && siteConfig.ecommerceDemoUrl ? (
                <div className="mt-5">
                  <a
                    href={siteConfig.ecommerceDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block rounded-xl border border-blue px-4 py-2 text-xs font-semibold text-blue hover:bg-tint"
                  >
                    Open live sample
                  </a>
                </div>
              ) : null}

              {item.href ? (
                <div className="mt-5">
                  <Link
                    href={item.href}
                    className="inline-block rounded-xl bg-blue px-4 py-2 text-xs font-semibold text-paper hover:opacity-90"
                  >
                    {item.actionLabel}
                  </Link>
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
