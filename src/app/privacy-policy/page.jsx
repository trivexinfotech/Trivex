import { siteConfig } from "@/data/site";
import { PRIVACY_DOC } from "@/data/legal";
import { LegalPageLayout } from "@/components/legal/LegalPageLayout";

// DRAFT LEGAL DOCUMENT: Review and tailor with qualified legal counsel before public launch.
export const metadata = {
  title: PRIVACY_DOC.title,
  description: `Privacy Policy for ${siteConfig.brandName} covering enquiry forms, email delivery, cookies, and optional analytics.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return <LegalPageLayout doc={PRIVACY_DOC} />;
}
