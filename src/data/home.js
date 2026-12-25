// Homepage sections data — plain words, short cards, easy to edit

export const HERO_DATA = {
  headline: "Get your business online, found on Google and earning more",
  subtitle:
    "We build fast websites and online stores, help nearby buyers find you on Google, run paid ads, set up site ad income, and take care of updates.",
  primaryButton: "Chat on WhatsApp",
  secondaryButton: "See our work",
  mockupSiteName: "Noor Hardware & Supply",
  mockupUrl: "noorhardware.example",
  mockupHeadline: "Tools and supplies with direct WhatsApp ordering",
  mockupSearchQuery: "hardware store near me",
  mockupChatText: "Do you have 12mm copper fittings in stock today?",
};

export const AUDIENCE_CARDS = [
  {
    title: "Retail & wholesale shops",
    line1: "Turn paper catalogs and chat orders into an online store.",
    line2: "Track stock, prices, and regular buyer credit in one place.",
  },
  {
    title: "Local news & media sites",
    line1: "Fast mobile story pages that keep local readers coming back.",
    line2: "Clean Google AdSense and direct sponsor banner spaces.",
  },
  {
    title: "Clinics & local services",
    line1: "Clear hours, services, and maps for people searching nearby.",
    line2: "One-tap phone and WhatsApp buttons that bring bookings.",
  },
  {
    title: "Startups & growing brands",
    line1: "Custom websites and internal tools built around your workflow.",
    line2: "One team for both building the site and bringing visitors.",
  },
];

export const SERVICE_CARDS = [
  {
    slug: "website-development",
    href: "/services/website-development",
    title: "Custom websites & online stores",
    line1: "Mobile-first business websites, stores, and order panels.",
    line2: "Includes stock and customer credit tracking when needed.",
  },
  {
    slug: "seo-local-growth",
    href: "/services/seo-local-growth",
    title: "SEO & Google visibility",
    line1: "Clean page structure and Google Business Profile setup.",
    line2: "Helps local searchers and social followers find your site.",
  },
  {
    slug: "google-ads-and-monetization",
    href: "/services/google-ads-and-monetization",
    title: "Paid ads & website ad income",
    line1: "Google and social ads that drive calls and messages.",
    line2: "Plus AdSense and sponsor banner setup to earn from traffic.",
  },
  {
    slug: "website-care-support",
    href: "/services/website-care-support",
    title: "Website help & monthly care",
    line1: "Content updates, product edits, backups, and security checks.",
    line2: "Speed fixes, hosting help, and simple monthly summaries.",
  },
];

export const WORK_ITEMS = [
  {
    id: "ecommerce",
    category: "builds",
    badge: "Sample build",
    title: "Online store and admin panel",
    summary: "Mobile storefront with product filters, cart, and order queue.",
    previewLeft: "Storefront & Cart",
    previewRight: "Admin Queue",
    useEcommerceConfigUrl: true,
  },
  {
    id: "ledger",
    category: "builds",
    badge: "Sample build",
    title: "Sales, stock and credit dashboard",
    summary: "Daily stock counts and customer credit balances in one table.",
    previewLeft: "Metro Builders",
    previewRight: "Balance due",
  },
  {
    id: "seo-build",
    category: "builds",
    badge: "Capability",
    title: "Fast web app and SEO setup",
    summary: "Clean headings, local business details, and fast phone loading.",
    previewLeft: "yourbusiness.example",
    previewRight: "Mobile ready",
  },
  {
    id: "extension",
    category: "builds",
    badge: "Sample build",
    title: "Custom browser tool",
    summary: "Small browser helper to speed up daily price and catalog checks.",
    previewLeft: "SKU pricing helper",
    previewRight: "Active",
  },
  {
    id: "news-demo",
    category: "demos",
    badge: "Concept demo",
    title: "Local news and media portal",
    summary: "Mobile news layout with sponsor slots and a show-ad-zones toggle.",
    previewLeft: "The Harbor Dispatch",
    previewRight: "300x250 Slot",
    href: "/demos/news-portal",
    actionLabel: "Open concept demo",
  },
  {
    id: "clinic-demo",
    category: "demos",
    badge: "Concept demo",
    title: "Clinic and service landing page",
    summary: "Paid search landing page with clear hours and sticky call bar.",
    previewLeft: "Cedar Valley Clinic",
    previewRight: "Sticky Call Bar",
    href: "/demos/clinic-landing",
    actionLabel: "Open concept demo",
  },
];

export const PROCESS_STEPS = [
  { number: "1", title: "Free call & review", text: "We check your current site or idea and point out quick wins." },
  { number: "2", title: "Clear plan & quote", text: "You get a plain list of what we will build and the exact cost." },
  { number: "3", title: "Build & launch", text: "We build, test on phones, set up tracking, and launch live." },
  { number: "4", title: "Monthly care & ads", text: "We keep backups, updates, and ad campaigns running smoothly." },
];

export const PRICING_PLANS = [
  {
    name: "Launch",
    tag: "Quote-based",
    summary: "For shops, clinics, and local services going online cleanly.",
    items: [
      "Custom mobile-first website or landing page",
      "WhatsApp, call, and contact form setup",
      "Basic Google Business and search setup",
    ],
  },
  {
    name: "Growth",
    tag: "Quote-based",
    summary: "For businesses ready for a catalog, ads, and steady leads.",
    items: [
      "Multi-page site or product catalog",
      "Google Search or social ad setup",
      "Call, WhatsApp, and form conversion tracking",
    ],
  },
  {
    name: "Scale",
    tag: "Quote-based",
    summary: "For stores, wholesale desks, and news portals earning online.",
    items: [
      "Full store, credit ledger, or news portal",
      "AdSense and direct sponsor banner zones",
      "Ongoing monthly care, backups, and updates",
    ],
  },
];

export const HOME_FAQS = [
  {
    // confirm before launch: verify handover terms
    question: "Who owns the domain name and hosting?",
    answer: "You do. Everything is registered in your business name so you keep full control.",
  },
  {
    // confirm before launch: adjust to actual studio timelines
    question: "How long does a website take to launch?",
    answer: "A simple business site usually takes 1 to 2 weeks; an online store takes 3 to 5 weeks.",
  },
  {
    question: "Does it work well on budget phones?",
    answer: "Yes. Every page is built for phone screens first and kept light so it opens quickly.",
  },
  {
    question: "Do I have to take a monthly care plan?",
    answer: "No, it is optional. You can ask us for updates anytime or choose a monthly plan.",
  },
  {
    question: "How is Google or Meta ad spend paid?",
    answer: "You pay Google or Meta directly from your card. Our setup and management fee is separate.",
  },
  {
    question: "How do direct sponsor banners work?",
    answer: "We set up fixed banner slots on your site so local businesses can pay you monthly to advertise.",
  },
];
