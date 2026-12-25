import Link from "next/link";
import { Check } from "lucide-react";
import { AD_SPEND_NOTE } from "@/data/site";
import { PRICING_PLANS } from "@/data/home";

export function Pricing() {
  return (
    <section id="pricing" className="bg-tint py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold text-navy sm:text-4xl">Starter plans</h2>
          <p className="mt-3 text-base text-body">
            Every project is quote-based and adjusted to what your business needs.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.name}
              className="flex flex-col justify-between rounded-xl border border-line bg-paper p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-2xl font-bold text-navy">{plan.name}</h3>
                  <span className="rounded-xl bg-tint px-3 py-1 text-xs font-semibold text-blue">
                    {plan.tag}
                  </span>
                </div>
                <p className="mt-3 text-sm text-body">{plan.summary}</p>

                <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
                  {plan.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-navy">
                      <Check className="h-4 w-4 text-blue mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-line pt-5 space-y-4">
                <p className="text-xs text-body">{AD_SPEND_NOTE}</p>
                <Link
                  href="#contact"
                  className="block w-full rounded-xl bg-blue px-5 py-3 text-center text-sm font-semibold text-paper hover:opacity-90"
                >
                  Request a {plan.name} quote
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
