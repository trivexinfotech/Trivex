import { AUDIENCE_CARDS } from "@/data/home";

export function Audience() {
  return (
    <section id="who-we-help" className="bg-tint py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold text-navy sm:text-4xl">Who we help</h2>
          <p className="mt-3 text-base text-body">
            Practical websites and growth help tailored to local and remote businesses.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {AUDIENCE_CARDS.map((card) => (
            <div
              key={card.title}
              className="rounded-xl border border-line bg-paper p-6"
            >
              <h3 className="text-xl font-bold text-navy">{card.title}</h3>
              <p className="mt-2 text-sm text-body">{card.line1}</p>
              <p className="mt-1 text-sm text-body">{card.line2}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
