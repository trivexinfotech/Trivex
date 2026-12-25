import { ChevronDown } from "lucide-react";

// Uses native HTML <details> and <summary> — works without JavaScript
export function Faq({
  items,
  heading = "Frequently asked questions",
  intro = "Clear answers on ownership, timing, phones, monthly care, and ad spend.",
  bgClass = "bg-tint",
  sectionId = "faq",
}) {
  return (
    <section id={sectionId} className={`${bgClass} py-16 lg:py-24`}>
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <h2 className="text-3xl font-bold text-navy sm:text-4xl">{heading}</h2>
        <p className="mt-3 text-base text-body">{intro}</p>

        <div className="mt-10 space-y-3">
          {items.map((item, idx) => (
            <details
              key={item.question}
              open={idx === 0}
              className="group rounded-xl border border-line bg-paper"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-base font-semibold text-navy">
                <span>{item.question}</span>
                <ChevronDown
                  className="h-5 w-5 shrink-0 text-blue transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="border-t border-line px-5 py-4 text-sm text-body">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
