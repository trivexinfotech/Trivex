import Link from "next/link";
import { siteConfig } from "@/data/site";
import { TERMS_DOC } from "@/data/legal";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

// DRAFT LEGAL COPY: Review with legal counsel before public launch.
export const metadata = {
  title: TERMS_DOC.title,
  description: `Terms of Engagement for ${siteConfig.brandName}.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <Navbar />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-16 sm:px-6 lg:py-24">
        <p className="text-xs font-semibold text-blue">Draft for review</p>
        <h1 className="mt-2 text-3xl font-bold text-navy sm:text-4xl">{TERMS_DOC.title}</h1>
        <div className="mt-8 space-y-6">
          {TERMS_DOC.sections.map((section) => (
            <section key={section.heading} className="space-y-2">
              <h2 className="text-xl font-bold text-navy">{section.heading}</h2>
              {section.paragraphs.map((text) => (
                <p key={text} className="text-base text-body">{text}</p>
              ))}
            </section>
          ))}
        </div>
        <Link href="/" className="mt-10 inline-block text-sm font-semibold text-blue hover:underline">
          Back to {siteConfig.brandName} homepage
        </Link>
      </main>
      <Footer />
    </div>
  );
}
