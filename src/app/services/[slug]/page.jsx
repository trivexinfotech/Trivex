import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PILLARS, SERVICE_DETAILS } from "@/data/content";
import { ServicePageTemplate } from "@/components/services/ServicePageTemplate";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export function generateStaticParams() {
  return Object.keys(SERVICE_DETAILS).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const detail = SERVICE_DETAILS[slug];
  if (!detail) return {};
  const pillar = PILLARS[detail.pillar];
  return {
    title: pillar.label,
    description: detail.lead,
    alternates: {
      canonical: pillar.href,
    },
    openGraph: {
      title: `${pillar.label} | Trivex`,
      description: detail.lead,
      url: pillar.href,
    },
  };
}

async function ServiceDetailContent({ params }) {
  const { slug } = await params;
  if (!SERVICE_DETAILS[slug]) {
    notFound();
  }
  return <ServicePageTemplate slug={slug} />;
}

function ServiceDetailShell() {
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <Navbar />
      <main className="flex-1 mx-auto w-full max-w-7xl px-6 py-16 sm:px-8">
        <div className="h-6 w-40 bg-mist mb-4" />
        <div className="h-12 max-w-2xl bg-mist mb-5" />
        <div className="h-5 max-w-xl bg-frost" />
      </main>
      <Footer />
    </div>
  );
}

export default function ServiceDetailPage({ params }) {
  return (
    <Suspense fallback={<ServiceDetailShell />}>
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}
