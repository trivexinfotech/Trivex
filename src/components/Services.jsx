import Link from "next/link";
import { SERVICE_CARDS } from "@/data/home";

export function Services() {
  return (
    <section id="services" className="bg-paper py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold text-navy sm:text-4xl">Services</h2>
          <p className="mt-3 text-base text-body">
            Everything you need to launch, get found, earn online, and stay updated.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {SERVICE_CARDS.map((service) => (
            <div
              key={service.slug}
              className="flex flex-col justify-between rounded-xl border border-line bg-paper p-6"
            >
              <div>
                <h3 className="text-xl font-bold text-navy">{service.title}</h3>
                <p className="mt-2 text-sm text-body">{service.line1}</p>
                <p className="mt-1 text-sm text-body">{service.line2}</p>
              </div>
              <div className="mt-4">
                <Link
                  href={service.href}
                  className="text-sm font-semibold text-blue hover:underline"
                >
                  View service details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
