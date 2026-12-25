// Central brand, contact, and navigation settings (edit before launch)
export const siteConfig = {
  brandName: "Trivex",
  tagline: "Get your business online, found on Google and earning more",
  description:
    "Trivex builds simple, fast websites and online stores, improves Google visibility, runs paid ads, sets up site ad revenue, and handles monthly care.",
  founderName: "Founder Name",
  founderRole: "Website & Growth Partner",
  founderBio:
    "Placeholder bio: Software engineer and growth partner handling both your website build and the everyday marketing work that brings calls, orders, and ad income.",
  serviceArea: "Your City & Remote Clients",
  phoneDisplay: "+00 00000 00000",
  phoneHref: "tel:+000000000000",
  whatsappNumber: "000000000000",
  email: "hello@example.com",
  domainUrl: "https://example.com",
  githubUrl: "",
  linkedinUrl: "",
  ecommerceDemoUrl: "",
  portraitSrc: "",
  copyrightYear: "2026",
  defaultWhatsappMessage: "Hi Trivex, I want to talk about getting my business online.",
};

export const NAV_LINKS = [
  { label: "Services", href: "/#services" },
  { label: "Work", href: "/#work" },
  { label: "Pricing", href: "/#pricing" },
  { label: "About", href: "/#about" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
];

export const AD_SPEND_NOTE =
  "Ad spend (Google, Meta) is paid directly to the platforms, separate from our setup and management fees.";

export function getCanonicalBaseUrl() {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (fromEnv && !fromEnv.includes("example.com")) {
    return fromEnv.replace(/\/+$/, "");
  }
  return siteConfig.domainUrl.replace(/\/+$/, "");
}

export function isPlaceholderValue(value) {
  const text = String(value || "").trim().toLowerCase();
  return (
    !text ||
    text.includes("example.com") ||
    text.includes("00000") ||
    text === "founder name" ||
    text === "your city & remote clients" ||
    text.includes("placeholder")
  );
}

export function buildWhatsAppHref(message = siteConfig.defaultWhatsappMessage) {
  const digits = siteConfig.whatsappNumber.replace(/\D/g, "");
  const encoded = encodeURIComponent(message);
  if (!digits || /^0+$/.test(digits)) return `https://wa.me/?text=${encoded}`;
  return `https://wa.me/${digits}?text=${encoded}`;
}
