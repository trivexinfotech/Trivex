import { PROCESS_STEPS } from "@/data/home";

export function Steps() {
  return (
    <section id="how-it-works" className="bg-paper py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold text-navy sm:text-4xl">How it works</h2>
          <p className="mt-3 text-base text-body">
            Four plain steps from our first chat to steady growth.
          </p>
        </div>

        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step) => (
            <li
              key={step.number}
              className="rounded-xl border border-line bg-paper p-6"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-tint text-sm font-bold text-blue">
                {step.number}
              </span>
              <h3 className="mt-4 text-lg font-bold text-navy">{step.title}</h3>
              <p className="mt-2 text-sm text-body">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
