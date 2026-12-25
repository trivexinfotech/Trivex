import Link from "next/link";
import { siteConfig } from "@/data/site";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export function LegalPageLayout({ doc }) {
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <Navbar />
      <main className="flex-1 mx-auto w-full max-w-4xl px-6 py-16 sm:px-8">
        <div className={`border-l-2 ${doc.accentClass} pl-4 mb-8`}>
          <p className={`text-xs font-semibold ${doc.eyebrowClass}`}>
            Legal · Draft for review
          </p>
          <h1 className="font-display-wide mt-2 text-3xl sm:text-4xl font-bold text-ink">
            {doc.title}
          </h1>
          <p className="mt-2 text-sm text-body">
            Applies to {siteConfig.brandName} ({siteConfig.serviceArea})
          </p>
        </div>

        <div className="prose-measure space-y-6 text-[16px] leading-relaxed text-body">
          {doc.sections.map((section) => (
            <section key={section.heading} className="space-y-2">
              <h2 className="font-display-wide text-xl font-bold text-ink">
                {section.heading}
              </h2>
              {section.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </section>
          ))}
        </div>

        <div className="mt-10 border-t border-ink/10 pt-6">
          <Link
            href="/"
            className="text-sm font-semibold text-blue-ink hover:underline underline-offset-4"
          >
            Back to {siteConfig.brandName} homepage
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
