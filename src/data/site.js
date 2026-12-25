export const siteConfig = {
    brandName: "Trivex",
    legalName: "Trivex Web Services",
    tagline: "Get your business online, found on Google and earning more",
    description: "Trivex builds custom websites, online stores, local SEO, paid ad campaigns, website ad monetization, and ongoing technical care for local and remote businesses.",
    founderName: "Founder Name",
    founderRole: "Engineering & Growth Lead",
    founderBio: "Placeholder bio: Software engineer and growth partner handling both the custom build—fast mobile websites, online stores, and business dashboards—and the practical marketing work that brings enquiries, paid traffic, and ad revenue.",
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
    defaultWhatsappMessage: "Hi Trivex, I'd like to discuss getting my business online.",
};
export const NAV_LINKS = [
    { label: "Services", href: "/#services" },
    { label: "Work", href: "/#work" },
    { label: "Pricing", href: "/#pricing" },
    { label: "About", href: "/#about" },
    { label: "FAQ", href: "/#faq" },
    { label: "Contact", href: "/#contact" },
];
export const FOOTER_EXPLORE_LINKS = [
    { label: "Who we help", href: "/#who-we-help" },
    { label: "Services", href: "/#services" },
    { label: "Work & proof", href: "/#work" },
    { label: "Starter plans", href: "/#pricing" },
    { label: "About", href: "/#about" },
    { label: "FAQ", href: "/#faq" },
];
export function getCanonicalBaseUrl() {
    const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
    if (fromEnv && !fromEnv.includes("example.com")) {
        return fromEnv.replace(/\/+$/, "");
    }
    return siteConfig.domainUrl.replace(/\/+$/, "");
}
export function isPlaceholderValue(value) {
    const normalized = value.trim().toLowerCase();
    return (!normalized ||
        normalized.includes("example.com") ||
        normalized.includes("00000") ||
        normalized === "founder name" ||
        normalized === "your city & remote clients" ||
        normalized.includes("placeholder"));
}
export function buildWhatsAppHref(message) {
    const digits = siteConfig.whatsappNumber.replace(/\D/g, "");
    const encoded = encodeURIComponent(message);
    if (!digits || /^0+$/.test(digits)) {
        return `https://wa.me/?text=${encoded}`;
    }
    return `https://wa.me/${digits}?text=${encoded}`;
}
