import { AD_SPEND_NOTE, siteConfig } from "@/data/site";

// DRAFT LEGAL COPY: Review with qualified legal counsel before public launch.

export const PRIVACY_DOC = {
  title: "Privacy Policy",
  sections: [
    {
      heading: "1. Enquiry details we collect",
      paragraphs: [
        `When you fill out the contact form on ${siteConfig.brandName}, we collect your name, business type, phone or WhatsApp number, selected services, and message so we can reply with a plan and quote.`,
      ],
    },
    {
      heading: "2. Email delivery and WhatsApp",
      paragraphs: [
        `When email delivery is turned on, enquiries go to ${siteConfig.email} via Resend. When email delivery is off or fails, we tell you clearly and give you a pre-filled WhatsApp link instead.`,
      ],
    },
    {
      heading: "3. Cookies and analytics",
      paragraphs: [
        "Optional analytics scripts load only when configured for this site and only after you click Accept on the cookie bar.",
      ],
    },
    {
      heading: "4. Contact",
      paragraphs: [
        `To ask about or delete enquiry details you shared with ${siteConfig.brandName}, email ${siteConfig.email}.`,
      ],
    },
  ],
};

export const TERMS_DOC = {
  title: "Terms of Engagement",
  sections: [
    {
      heading: "1. Scope and quotes",
      paragraphs: [
        `All websites, stores, SEO work, and care plans from ${siteConfig.brandName} are quoted and agreed in writing before work begins. Sample layouts shown on this site are demos, not real client numbers.`,
      ],
    },
    {
      heading: "2. Ad spend and accounts",
      paragraphs: [
        AD_SPEND_NOTE,
        `Your domain, hosting, and ad accounts stay in your name. ${siteConfig.brandName} does not promise specific Google rankings or guaranteed ad returns.`,
      ],
    },
    {
      heading: "3. Monthly care",
      paragraphs: [
        "Monthly care covers agreed updates, backups, security checks, and support. Larger new features are quoted separately.",
      ],
    },
    {
      heading: "4. Questions",
      paragraphs: [
        `Email ${siteConfig.email} with any questions about these draft terms.`,
      ],
    },
  ],
};
