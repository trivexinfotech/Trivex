import { siteConfig } from "@/data/site";
import { TERMS_DOC } from "@/data/legal";
import { LegalPageLayout } from "@/components/legal/LegalPageLayout";

// DRAFT LEGAL DOCUMENT: Review and tailor with qualified legal counsel before public launch.
export const metadata = {
  title: TERMS_DOC.title,
  description: `Terms of service, project engagement, domain ownership, and ad spend billing terms for ${siteConfig.brandName}.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return <LegalPageLayout doc={TERMS_DOC} />;
}
