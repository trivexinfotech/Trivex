import { siteConfig } from "@/data/site";
import { AD_SPEND_DISCLOSURE } from "@/data/content";

// DRAFT LEGAL COPY: Review and tailor with qualified legal counsel before public launch.

export const PRIVACY_DOC = {
  accentClass: "border-blue",
  eyebrowClass: "text-blue-ink",
  title: "Privacy Policy",
  sections: [
    {
      heading: "1. Enquiry data we collect",
      paragraphs: [
        `When you submit the contact form on ${siteConfig.brandName}, we collect your name, business type, phone or WhatsApp number, selected services, and project message solely to respond to your enquiry and prepare a scope or quote.`,
      ],
    },
    {
      heading: "2. Email processing and WhatsApp handoff",
      paragraphs: [
        `When automated email delivery is active, enquiry details are sent through Resend to our business inbox (${siteConfig.email}). If automated email delivery is not active or fails, we do not store your enquiry silently and instead provide a direct WhatsApp link so you remain in control of sending your message.`,
      ],
    },
    {
      heading: "3. Cookies, analytics and advertising pixels",
      paragraphs: [
        "Optional analytics or advertising scripts (such as Google Analytics, Google Tag Manager, or Meta Pixel) are only enabled when configured for this deployment and only load after you grant consent in the cookie banner. You may decline optional tracking at any time without losing access to the site or WhatsApp contact.",
      ],
    },
    {
      heading: "4. Contact and data requests",
      paragraphs: [
        `To update or delete enquiry details you have shared with ${siteConfig.brandName}, email ${siteConfig.email}.`,
      ],
    },
  ],
};

export const TERMS_DOC = {
  accentClass: "border-coral",
  eyebrowClass: "text-coral",
  title: "Terms of Engagement",
  sections: [
    {
      heading: "1. Proposals and project scope",
      paragraphs: [
        `All websites, online stores, dashboards, SEO work, and care plans provided by ${siteConfig.brandName} are quote-based and agreed in writing before work starts. Concept demos shown on this site are illustrative examples and do not represent real client metrics.`,
      ],
    },
    {
      heading: "2. Advertising spend and platform fees",
      paragraphs: [
        AD_SPEND_DISCLOSURE,
        `Client accounts remain the property of the business owner. ${siteConfig.brandName} does not guarantee specific search rankings or ad return projections.`,
      ],
    },
    {
      heading: "3. Ongoing care and updates",
      paragraphs: [
        "Monthly care covers agreed content updates, backups, security checks, and technical support. Major new features outside the agreed monthly scope are quoted separately.",
      ],
    },
    {
      heading: "4. Enquiries",
      paragraphs: [
        `Questions about these draft terms can be directed to ${siteConfig.email}.`,
      ],
    },
  ],
};
