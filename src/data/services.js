// Data for the 4 dedicated service pages

export const SERVICE_PAGES = {
  "website-development": {
    shortName: "Websites & stores",
    title: "Custom websites and online stores built for daily business",
    intro:
      "Fast mobile websites, online stores, and simple admin tools for stock and customer credit.",
    whatsappText: "Hi Trivex, I want to discuss a website or online store.",
    demoHeading: "Try desktop vs. phone width",
    demoText: "Drag the slider to see how one page stays clean from desktop down to a small phone.",
    deliverables: [
      "Business website or mobile-first web app",
      "Online store with cart and WhatsApp ordering",
      "Admin panel for stock, prices, and customer credit",
      "Full ownership of your domain and hosting",
    ],
    faqs: [
      {
        question: "Can I edit products and prices myself?",
        answer: "Yes. Online stores include an easy admin view, or you can send updates to us anytime.",
      },
      {
        question: "Can you track customer credit balances?",
        answer: "Yes. We can add a clean sales and credit ledger for regular wholesale or retail buyers.",
      },
      {
        // confirm before launch: verify onboarding checklist
        question: "What do you need from me to start?",
        answer: "A short call, your service or product list, logo if you have one, and contact details.",
      },
    ],
  },
  "seo-local-growth": {
    shortName: "SEO & local search",
    title: "SEO and Google visibility so nearby buyers find you",
    intro:
      "Clear page titles, local business details, and clean links—never fake ranking promises.",
    whatsappText: "Hi Trivex, I want help getting my business found on Google.",
    demoHeading: "Check what makes a listing complete",
    demoText: "Click items below to see how clean page setup and profile details add up.",
    deliverables: [
      "Clear page titles, headings, and descriptions",
      "Google Business Profile hours, categories, and area check",
      "Clean site links for search engines",
      "Landing pages that turn social visitors into repeat readers",
    ],
    faqs: [
      {
        question: "Do you guarantee the #1 spot on Google?",
        answer: "No. Nobody can promise a fixed Google rank, but clean structure gives your site its best shot.",
      },
      {
        question: "Can you improve an existing website?",
        answer: "Yes. We review your current pages, fix missing details, and tidy slow layouts.",
      },
      {
        question: "How does this help WhatsApp and social traffic?",
        answer: "Your posts link back to clear pages on your own site that search engines can find too.",
      },
    ],
  },
  "google-ads-and-monetization": {
    shortName: "Ads & monetization",
    title: "Paid ads to win buyers, plus website ad slots to earn income",
    intro:
      "Reach new customers with Google and social ads, or earn from readers with AdSense and sponsor banners.",
    whatsappText: "Hi Trivex, I want to talk about paid ads or website ad income.",
    demoHeading: "Two ways ads work for your business",
    demoText: "Switch tabs to see how paid customer ads differ from earning money on your own site.",
    deliverables: [
      "Google Search, Display, and Local ad setup",
      "Promo banners and social ad visuals",
      "Call, WhatsApp, and contact form tracking",
      "AdSense setup and direct 300x250 sponsor banner slots",
    ],
    faqs: [
      {
        question: "Who pays the Google or Meta ad bill?",
        answer: "You pay Google or Meta directly from your account. Our setup and care fee is billed separately.",
      },
      {
        question: "Will ads break the reading layout on a news site?",
        answer: "No. We reserve fixed banner spaces so stories never jump around while loading.",
      },
      {
        question: "How do I know which ads bring enquiries?",
        answer: "We track form sends, phone taps, and WhatsApp clicks (only after cookie consent).",
      },
    ],
  },
  "website-care-support": {
    shortName: "Monthly care",
    title: "Website help and monthly care to keep things running",
    intro:
      "We handle product updates, speed checks, backups, and security so you never worry about your site.",
    whatsappText: "Hi Trivex, I need ongoing website care and updates.",
    demoHeading: "Inside a monthly care checkup",
    demoText: "Click a tab to see the routine updates and checks we handle every month.",
    deliverables: [
      "Regular product, price, and banner updates",
      "Scheduled off-site backups before changes",
      "Speed checks, bug fixes, and broken-link cleanup",
      "Hosting help and a short monthly summary",
    ],
    faqs: [
      {
        question: "Can you look after a site you did not build?",
        answer: "Often yes. We review the code and hosting access first to confirm we can support it cleanly.",
      },
      {
        question: "How do I send a small price or photo change?",
        answer: "Just message us on WhatsApp or email and we update the page for you.",
      },
      {
        // confirm before launch: confirm notice period
        question: "Am I locked into a long contract?",
        answer: "No. Monthly care is flexible and you can pause or stop whenever you like.",
      },
    ],
  },
};

export const SEO_CHECKLIST_ITEMS = [
  "Clear page title with business name and city",
  "Verified hours, phone, and WhatsApp on Google Business",
  "Dedicated page for each main service",
  "Fast loading on budget Android phones",
  "Clear call and WhatsApp buttons near the top",
];

export const CARE_BOARD_TABS = [
  {
    id: "updates",
    label: "Updates",
    items: [
      "Swap seasonal promo banners and holiday hours",
      "Add new products, prices, or photos sent on WhatsApp",
    ],
  },
  {
    id: "backups",
    label: "Backups",
    items: [
      "Save automated restore backups off-site",
      "Test contact form and WhatsApp links every month",
    ],
  },
  {
    id: "security",
    label: "Security",
    items: [
      "Keep HTTPS certificates and site packages updated",
      "Watch domain and hosting renewals so nothing expires",
    ],
  },
  {
    id: "speed",
    label: "Speed",
    items: [
      "Compress heavy uploaded images for mobile visitors",
      "Send a plain one-page monthly summary",
    ],
  },
];
