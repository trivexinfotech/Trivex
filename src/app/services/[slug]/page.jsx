import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { buildWhatsAppHref } from "@/data/site";
import { SERVICE_PAGES } from "@/data/services";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Faq } from "@/components/Faq";
import { WhatsAppIcon } from "@/components/Icons";
import { ServiceInteractive } from "@/components/ServiceInteractive";

export function generateStaticParams() {
  return Object.keys(SERVICE_PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = SERVICE_PAGES[slug];
  if (!page) return {};
  return {
    title: page.shortName,
    description: page.intro,
    alternates: { canonical: `/services/${slug}` },
    openGraph: { title: `${page.shortName} | Trivex`, description: page.intro, url: `/services/${slug}` },
  };
}

async function ServiceContent({ params }) {
  const { slug } = await params;
  const page = SERVICE_PAGES[slug];
  if (!page) notFound();

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <Navbar />
      <main className="flex-1">
        <section className="bg-paper py-16 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Link href="/#services" className="text-sm font-semibold text-blue hover:underline">
              Back to all services
            </Link>
            <h1 className="mt-4 max-w-3xl text-3xl font-bold text-navy sm:text-5xl">
              {page.title}
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-body">{page.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={buildWhatsAppHref(page.whatsappText)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-orange px-6 py-3.5 text-sm font-semibold text-navy hover:opacity-90"
              >
                <WhatsAppIcon />
                <span>Chat on WhatsApp</span>
              </a>
              <Link
                href="/#contact"
                className="inline-flex items-center rounded-xl border border-blue px-6 py-3.5 text-sm font-semibold text-blue hover:bg-tint"
              >
                Request a quote
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-tint py-16 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="text-2xl font-bold text-navy sm:text-3xl">{page.demoHeading}</h2>
            <p className="mt-2 mb-8 text-base text-body">{page.demoText}</p>
            <ServiceInteractive slug={slug} />
          </div>
        </section>

        <section className="bg-paper py-16 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="text-2xl font-bold text-navy sm:text-3xl">What is included</h2>
            <p className="mt-2 text-base text-body">Clear items agreed upfront before work starts.</p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {page.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3 rounded-xl border border-line bg-paper p-5 text-sm font-medium text-navy">
                  <Check className="h-5 w-5 text-blue shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Faq items={page.faqs} heading="Common questions" intro="Quick answers before you message us." bgClass="bg-tint" sectionId="service-faq" />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default function ServiceDetailPage({ params }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-paper" />}>
      <ServiceContent params={params} />
    </Suspense>
  );
}
