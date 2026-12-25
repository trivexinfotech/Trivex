export const PILLARS = {
    websites: {
        key: "websites",
        slug: "website-development",
        href: "/services/website-development",
        label: "Custom websites & online stores",
        shortLabel: "Websites & stores",
        accentHex: "#337EF2",
        textHex: "#1D5FD1",
        softBg: "#EFF5FF",
        borderHex: "rgba(51, 126, 242, 0.28)",
        whatsappDraft: "Hi Trivex, I want to discuss a custom website or online store for my business.",
    },
    seo: {
        key: "seo",
        slug: "seo-local-growth",
        href: "/services/seo-local-growth",
        label: "SEO & online visibility",
        shortLabel: "SEO & local search",
        accentHex: "#941BFF",
        textHex: "#7A12D8",
        softBg: "#F6EEFF",
        borderHex: "rgba(148, 27, 255, 0.28)",
        whatsappDraft: "Hi Trivex, I want help getting my business found on Google and local search.",
    },
    ads: {
        key: "ads",
        slug: "google-ads-and-monetization",
        href: "/services/google-ads-and-monetization",
        label: "Ads, growth & monetization",
        shortLabel: "Ads & monetization",
        accentHex: "#FE517C",
        textHex: "#C82350",
        softBg: "#FFF0F4",
        borderHex: "rgba(254, 81, 124, 0.3)",
        whatsappDraft: "Hi Trivex, I want to talk about running Google/social ads or earning from website ad slots.",
    },
    care: {
        key: "care",
        slug: "website-care-support",
        href: "/services/website-care-support",
        label: "Website assistance & monthly care",
        shortLabel: "Monthly care",
        accentHex: "#12CFFD",
        textHex: "#0C7BA0",
        softBg: "#ECFBFF",
        borderHex: "rgba(18, 207, 253, 0.34)",
        whatsappDraft: "Hi Trivex, I need ongoing website care, updates, backups, and technical support.",
    },
};
export const HERO_STAGE_PRESETS = [
    {
        id: "shop",
        label: "Shop",
        browserTitle: "Noor Hardware & Supply",
        browserPath: "shop.local/catalog",
        browserHeadline: "Order building tools & hardware with WhatsApp checkout",
        browserAction: "Browse catalog",
        searchQuery: "hardware store open near me",
        searchDomain: "noorhardware.example",
        searchSnippet: "Power tools, plumbing fittings, and same-day local dispatch. Direct order desk.",
        chatSender: "Walk-in buyer",
        chatMessage: "Do you have 12mm copper fittings in stock for pickup today?",
        adTag: "Local Search Ad",
        adText: "Hardware & Bulk Supply — Direct Trade Rates",
        accentHex: "#337EF2",
    },
    {
        id: "news",
        label: "News portal",
        browserTitle: "Metro Ledger Daily",
        browserPath: "metroledger.example/city",
        browserHeadline: "Evening civic update: bus corridor schedule & market hours",
        browserAction: "Read edition",
        searchQuery: "local city news today",
        searchDomain: "metroledger.example",
        searchSnippet: "Daily neighborhood reporting, civic notices, and verified local events calendar.",
        chatSender: "Local sponsor",
        chatMessage: "We'd like to book the top banner slot for our weekend opening.",
        adTag: "Sponsor Slot · 300×250",
        adText: "Neighborhood Sponsor Placement — Direct Booking",
        accentHex: "#FE517C",
    },
    {
        id: "clinic",
        label: "Clinic",
        browserTitle: "Cedar Valley Dental Care",
        browserPath: "cedardental.example/book",
        browserHeadline: "Family checkups, digital X-rays & evening slots",
        browserAction: "Request visit",
        searchQuery: "evening dental clinic near me",
        searchDomain: "cedardental.example",
        searchSnippet: "Open Mon–Sat until 8 PM. Clear fee guide, parking info, and direct appointment desk.",
        chatSender: "New patient",
        chatMessage: "Can I book a routine checkup for Thursday at 6:30 PM?",
        adTag: "Google Search Campaign",
        adText: "Evening Dental Checkups — Book Direct",
        accentHex: "#941BFF",
    },
    {
        id: "startup",
        label: "Startup",
        browserTitle: "KiteStock Dispatch",
        browserPath: "kitestock.example/app",
        browserHeadline: "Track warehouse stock, credit accounts & route deliveries",
        browserAction: "Open workspace",
        searchQuery: "simple stock and credit ledger web app",
        searchDomain: "kitestock.example",
        searchSnippet: "Browser-based stock control and customer balance tracking built for small teams.",
        chatSender: "Operations lead",
        chatMessage: "Can we export weekly credit statements directly from the dashboard?",
        adTag: "Display & Retargeting",
        adText: "Clear Stock & Credit Tracking for Growing Teams",
        accentHex: "#12CFFD",
    },
];
export const WHO_WE_HELP = [
    {
        id: "retail",
        title: "Retail & wholesale shops",
        shortTitle: "Retail & wholesale",
        typicalProblem: "Product catalogs sit trapped in messy PDFs or chat threads, stock changes daily, and regular buyers track credit in paper notebooks.",
        whatTrivexBuilds: "A fast mobile storefront paired with a clean admin panel, live inventory updates, customer credit ledgers, and Google Business visibility so local buyers find you and order directly.",
        keyOutputs: [
            "Mobile product catalog & WhatsApp or online checkout",
            "Admin dashboard for stock, pricing & customer credit ledger",
            "Local search & Google Business setup for nearby buyers",
        ],
        recommendedPillars: ["websites", "seo", "care"],
    },
    {
        id: "news",
        title: "Local news & media portals",
        shortTitle: "News & media",
        typicalProblem: "Slow template blogs drop readers on mobile, social traffic disappears after a click, and ad placements feel cluttered or earn little.",
        whatTrivexBuilds: "A crisp, fast-loading publishing site built for phone readers, structured with clean AdSense and direct sponsor banner zones that bring in steady revenue without breaking the layout.",
        keyOutputs: [
            "Fast article pages built for mobile news readers",
            "AdSense integration + clearly defined direct sponsor slots",
            "Share-ready headlines & search-indexed story structure",
        ],
        recommendedPillars: ["websites", "ads", "care"],
    },
    {
        id: "clinic",
        title: "Clinics, coaching & service businesses",
        shortTitle: "Clinics & services",
        typicalProblem: "Potential patients or students search on Google Maps, land on an outdated page with buried hours, and leave before calling or messaging.",
        whatTrivexBuilds: "A clear, high-trust landing page built for phone visitors, connected to Google Search and Local ads, with one-tap call or WhatsApp enquiries and accurate service details.",
        keyOutputs: [
            "Service landing pages built for paid search & Maps traffic",
            "Google Search & Local ads with conversion tracking",
            "Clear hours, directions & one-tap WhatsApp enquiry flow",
        ],
        recommendedPillars: ["seo", "ads", "websites"],
    },
    {
        id: "startup",
        title: "Startups & growing brands",
        shortTitle: "Startups & brands",
        typicalProblem: "Off-the-shelf builders hit walls when you need custom workflows, internal portals, or coordinated launch campaigns without hiring two separate agencies.",
        whatTrivexBuilds: "Custom web applications, customer portals, and campaign landing pages engineered together with search foundations, paid acquisition creatives, and ongoing technical support.",
        keyOutputs: [
            "Custom Next.js web apps, portals & internal tools",
            "Launch-ready creatives, search campaigns & tracking",
            "Single partner handling both engineering and growth care",
        ],
        recommendedPillars: ["websites", "ads", "care"],
    },
];
export const SERVICE_STORY_ITEMS = [
    {
        pillar: "websites",
        index: "01",
        title: "Custom websites and online stores",
        summary: "From crisp company sites to full online stores and daily operations tools—built fast for mobile screens first, with clean admin controls you can actually use.",
        highlights: [
            "Business websites & mobile-first web apps",
            "E-commerce storefronts & admin dashboards",
            "Live inventory, customer credit & ledger tracking",
        ],
        ctaLabel: "Explore Websites",
    },
    {
        pillar: "seo",
        index: "02",
        title: "SEO and online visibility",
        summary: "Clean structure so search engines understand what you sell and where you operate, turning one-time social or chat visitors into repeat website customers.",
        highlights: [
            "On-page SEO, clean headings & structured metadata",
            "Google Business Profile setup & local search targeting",
            "Turning social and chat audiences into repeat visitors",
        ],
        ctaLabel: "Explore SEO",
    },
    {
        pillar: "ads",
        index: "03",
        title: "Ads, growth and monetization",
        summary: "Two focused ways to make traffic pay off: reaching new buyers through targeted ads, or earning directly from your own website traffic.",
        highlights: [
            "Paid ads & creatives: Google Search, Display, Local, social creatives & promo banners",
            "Website ad monetization: AdSense setup & direct sponsor banner slots",
            "Clean conversion tracking so you see which campaigns drive enquiries",
        ],
        ctaLabel: "Explore Ads & Monetization",
    },
    {
        pillar: "care",
        index: "04",
        title: "Website assistance and monthly care",
        summary: "Launch is day one, not the finish line. We keep your site fast, backed up, updated with new products or posts, and safe from breakage.",
        highlights: [
            "Regular content, banner & product updates",
            "Speed tuning, bug fixes, backups & security checks",
            "Hosting assistance & plain-English monthly reports",
        ],
        ctaLabel: "Explore Monthly Care",
    },
];
export const WORK_ITEMS = [
    {
        id: "ecommerce-admin",
        title: "Full-stack e-commerce store and admin panel",
        category: "builds",
        badge: "Sample build",
        pillar: "websites",
        summary: "Customer-facing mobile storefront paired with an order, catalog, and status management dashboard.",
        details: [
            "Category filtering, cart & direct order desk",
            "Admin product editor, stock alerts & order status flow",
        ],
        useEcommerceConfigUrl: true,
    },
    {
        id: "sales-credit-ledger",
        title: "Sales, inventory and credit dashboard",
        category: "builds",
        badge: "Sample build",
        pillar: "websites",
        summary: "Operational web workspace built for wholesale and retail teams tracking daily stock movement and customer credit balances.",
        details: [
            "Live item counts with low-stock flags",
            "Customer credit ledger with payment history & balances",
        ],
    },
    {
        id: "web-app-seo-engineering",
        title: "Custom web app and SEO engineering",
        category: "builds",
        badge: "Capability",
        pillar: "seo",
        summary: "Clean App Router architecture, structured business data, fast page loads, and local search readiness built in from line one.",
        details: [
            "Semantic headings, clean metadata & local schema",
            "Mobile-first layout engineered for core web vitals",
        ],
    },
    {
        id: "browser-tool-extension",
        title: "Custom browser tool or extension",
        category: "builds",
        badge: "Sample build",
        pillar: "care",
        summary: "Lightweight browser companion tools that automate repetitive listing, price checks, or tab workflows for small teams.",
        details: [
            "Focused single-purpose popup & quick capture",
            "Built for real daily operator speed",
        ],
    },
    {
        id: "news-portal-demo",
        title: "Local news and media portal",
        category: "demos",
        badge: "Concept demo",
        pillar: "ads",
        summary: "Editorial front page designed for phone readers, featuring a pausable breaking ticker, sponsor slots, and clean AdSense zones.",
        details: [
            "Top leaderboard & 300×250 sidebar sponsor placements",
            "Interactive 'Show ad zones' overlay to inspect inventory",
        ],
        actionHref: "/demos/news-portal",
        actionLabel: "Open concept demo",
    },
    {
        id: "clinic-landing-demo",
        title: "Clinic and service landing page",
        category: "demos",
        badge: "Concept demo",
        pillar: "ads",
        summary: "Focused mobile-first landing page built for paid Google Search traffic with clear hours, services, and sticky enquiry bar.",
        details: [
            "Clear trust checklist & no-clutter service scope",
            "Sticky mobile call and message action bar",
        ],
        actionHref: "/demos/clinic-landing",
        actionLabel: "Open concept demo",
    },
];
export const HOW_IT_WORKS = [
    {
        number: "01",
        title: "Free call and audit",
        description: "We look at your current website, Google Business listing, or manual workflow and point out what is holding back calls or sales.",
        pillar: "websites",
    },
    {
        number: "02",
        title: "Clear plan and quote",
        description: "You get a plain-English scope listing exactly what gets built, what stays yours, and a transparent quote before any work begins.",
        pillar: "seo",
    },
    {
        number: "03",
        title: "Build and launch",
        description: "We build your site, store, or dashboard, wire up search metadata and conversion tracking, and test on real mobile screens before going live.",
        pillar: "ads",
    },
    {
        number: "04",
        title: "Ongoing care and ads",
        description: "After launch we handle updates, backups, paid campaigns, or ad monetization tuning so your site keeps earning without extra stress.",
        pillar: "care",
    },
];
export const AD_SPEND_DISCLOSURE = "Ad spend (Google, Meta) is paid directly to the platforms, separate from our setup and management fees.";
export const STARTER_PLANS = [
    {
        id: "launch",
        name: "Launch",
        subtitle: "Get online cleanly and clearly",
        pricingLabel: "Quote-based · Customizable",
        pillar: "websites",
        idealFor: "Local shops, clinics, and service businesses needing a strong first online presence.",
        includes: [
            "Custom mobile-first website or landing page",
            "WhatsApp, call & enquiry form integration",
            "On-page SEO essentials & Google Business check",
            "Clean handover with domain & hosting in your name",
        ],
        adSpendNote: AD_SPEND_DISCLOSURE,
    },
    {
        id: "growth",
        name: "Growth",
        subtitle: "Attract buyers and track enquiries",
        pricingLabel: "Quote-based · Customizable",
        pillar: "ads",
        idealFor: "Growing businesses ready for an online catalog, local search visibility, and paid campaigns.",
        includes: [
            "Everything in Launch, plus multi-page or catalog build",
            "Google Search / Local ad campaign & creative setup",
            "Conversion tracking across forms, calls & WhatsApp",
            "Monthly performance check-in & content updates",
        ],
        adSpendNote: AD_SPEND_DISCLOSURE,
    },
    {
        id: "scale",
        name: "Scale",
        subtitle: "Custom apps, stores & ad revenue",
        pricingLabel: "Quote-based · Customizable",
        pillar: "seo",
        idealFor: "Online stores, wholesale operations, and news portals needing custom dashboards or monetization.",
        includes: [
            "Full e-commerce store, credit ledger, or editorial portal",
            "AdSense & direct sponsor banner zone architecture",
            "Multi-channel ad creatives & ongoing optimization",
            "Priority monthly care, backups, speed & security checks",
        ],
        adSpendNote: AD_SPEND_DISCLOSURE,
    },
];
export const HOMEPAGE_FAQS = [
    {
        id: "ownership",
        question: "Who owns the domain name, website code, and hosting account?",
        // confirm before launch: verify exact handover & repo licensing terms
        answer: "You do. Domains and hosting accounts are registered under your own business name and billing details, and you keep full access after handover.",
        confirmBeforeLaunch: true,
    },
    {
        id: "timelines",
        question: "How long does it take to launch a website or store?",
        // confirm before launch: adjust timelines to actual studio capacity
        answer: "A focused business website or landing page typically ships in 1 to 2 weeks once copy and product details are ready; custom online stores or inventory dashboards typically take 3 to 5 weeks depending on scope.",
        confirmBeforeLaunch: true,
    },
    {
        id: "mobile",
        question: "Will everything work properly on budget Android phones and slow connections?",
        answer: "Yes. Most local customers visit from phones, so every layout is built mobile-first, tested at 360px and 390px widths, and kept lightweight with crisp SVG/CSS interfaces rather than heavy scripts.",
    },
    {
        id: "care",
        question: "Do I have to sign up for monthly care after the website launches?",
        answer: "No, monthly care is optional. If you want us to handle ongoing product updates, backups, security checks, speed fixes, and monthly reports, we can include a care plan; otherwise we hand over a clean setup.",
    },
    {
        id: "ad-spend",
        question: "How does billing work for Google Ads and Meta Ads?",
        answer: "Your ad budget goes straight from your card or billing account to Google or Meta so you always control daily limits and receipts. Our fee covers campaign setup, creatives, tracking, and ongoing management separately.",
    },
    {
        id: "sponsor-banners",
        question: "How do direct sponsor banners work on a news or content site?",
        answer: "Instead of relying only on automatic ad networks, we build dedicated ad slots (such as top leaderboards and 300×250 sidebar boxes) with clear labeling so you can sell fixed-rate banner placements directly to local businesses.",
    },
];
export const SERVICE_DETAILS = {
    "website-development": {
        pillar: "websites",
        title: "Custom websites and online stores built for daily business",
        lead: "Whether you need a fast company website, a mobile-friendly online store, or a custom inventory and customer credit ledger, we engineer software around how your business actually works.",
        whoIsItFor: "Built for retail and wholesale shops, clinics, service teams, and startups tired of slow templates that break on phones.",
        deliverables: [
            "Custom mobile-first website or full-stack web application",
            "E-commerce storefront with cart, categories, and direct WhatsApp or online checkout",
            "Admin workspace for products, live inventory, customer credit, and ledger tracking",
            "Fast page loads, accessible navigation, and clean handover",
        ],
        outcomesTitle: "Built to work at phone size first",
        outcomesNote: "Drag the handle below to see how one layout adapts cleanly from desktop down to a narrow phone screen without cramped buttons or hidden text.",
        faqs: [
            {
                id: "web-edit",
                question: "Can I update prices, products, or photos myself after launch?",
                answer: "Yes. Stores and dashboards include a straightforward admin panel, and for simpler sites we either wire up easy content editing or handle updates under monthly care.",
            },
            {
                id: "web-ledger",
                question: "Can you include customer credit or wholesale account tracking?",
                answer: "Yes. We can build a dedicated sales, stock, and customer credit ledger inside your admin area so balances are recorded cleanly instead of sitting in paper books.",
            },
            {
                id: "web-timeline",
                question: "What do you need from me to start?",
                // confirm before launch: verify onboarding checklist
                answer: "Just a short call, your service or product list, logo/brand colors if you have them, and your phone/WhatsApp details.",
                confirmBeforeLaunch: true,
            },
        ],
    },
    "seo-local-growth": {
        pillar: "seo",
        title: "SEO and local search visibility so nearby buyers find you first",
        lead: "We structure your pages, headings, local business details, and metadata so Google clearly understands what you offer and where you serve customers—without gimmicks or empty ranking promises.",
        whoIsItFor: "Ideal for local shops, clinics, coaching centers, and regional publishers relying too heavily on word-of-mouth or fleeting social posts.",
        deliverables: [
            "Clean on-page SEO: titles, descriptions, headings, and internal links",
            "Structured LocalBusiness / service metadata and XML sitemap setup",
            "Google Business Profile optimization guidance (hours, categories, service areas)",
            "Content hubs designed to bring social and WhatsApp audiences back to your website",
        ],
        outcomesTitle: "Complete signals build real visibility",
        outcomesNote: "Toggle each item on the sample listing below to see how technical structure and complete profile data add up. We focus on measurable completeness—never artificial ranking guarantees.",
        faqs: [
            {
                id: "seo-guarantee",
                question: "Do you guarantee the #1 spot on Google?",
                answer: "No honest partner can guarantee a fixed Google position because search algorithms depend on competition, distance, and ongoing activity. We guarantee clean technical SEO, accurate local signals, and fast mobile pages.",
            },
            {
                id: "seo-existing",
                question: "Can you fix SEO on an existing website?",
                answer: "Yes. We audit headings, page speed, broken links, metadata, and Google Business alignment, then clean them up or recommend a rebuild only if the current platform blocks progress.",
            },
            {
                id: "seo-social",
                question: "How does this connect with WhatsApp and social media?",
                answer: "Instead of sending followers to dead-end links, we give you fast landing pages and shareable updates that bring repeat traffic back to your own site.",
            },
        ],
    },
    "google-ads-and-monetization": {
        pillar: "ads",
        title: "Paid ads to bring buyers in, plus ad monetization to earn from traffic",
        lead: "Two distinct services under one roof: running targeted Google and social campaigns that turn searches into calls, or setting up clean AdSense and direct sponsor slots on content-rich websites.",
        whoIsItFor: "For service businesses and stores ready for immediate enquiries, and for local news portals or blogs ready to monetize existing readership.",
        deliverables: [
            "Google Search, Display, and Local ad campaign setup and management",
            "Social ad creatives, promotional banners, and matching landing pages",
            "Conversion tracking on calls, WhatsApp clicks, and enquiry forms",
            "AdSense placement setup and dedicated direct sponsor banner slots (e.g. leaderboard & 300×250)",
        ],
        outcomesTitle: "Two directions of ad value",
        outcomesNote: "Switch below between buying targeted attention for your business and selling clean ad space on your own portal. Ad spend is always paid directly to Google or Meta.",
        faqs: [
            {
                id: "ads-spend",
                question: "Who pays the Google or Meta ad bill?",
                answer: "You pay Google or Meta directly from your own billing method. Our setup and management fee is billed separately so you always see exact platform spend.",
            },
            {
                id: "ads-monetize",
                question: "Will display ads ruin the reading experience on my news site?",
                answer: "Not when planned properly. We reserve fixed-aspect slots that prevent layout jumps and balance automatic AdSense units with higher-margin direct local sponsor banners.",
            },
            {
                id: "ads-tracking",
                question: "How do I know if the ads are bringing real enquiries?",
                answer: "We wire up conversion events for enquiry submissions, phone taps, and WhatsApp clicks (respecting visitor cookie consent) before launching paid spend.",
            },
        ],
    },
    "website-care-support": {
        pillar: "care",
        title: "Website assistance and monthly care that keeps everything running",
        lead: "Sites go stale when nobody watches backups, speed, broken links, or seasonal product updates. We act as your on-call technical team with plain monthly checkups.",
        whoIsItFor: "For busy owners who want new banners, price changes, security checks, and hosting issues handled quickly without hiring full-time staff.",
        deliverables: [
            "Ongoing content, banner, service, and product catalog updates",
            "Speed monitoring, bug fixes, and broken-link cleanup",
            "Scheduled backups, security checks, and dependency updates",
            "Hosting/DNS assistance and a plain-English monthly summary",
        ],
        outcomesTitle: "What a calm monthly care cycle looks like",
        outcomesNote: "Click through the sample monthly care board below to see the routine checks and updates handled behind the scenes.",
        faqs: [
            {
                id: "care-existing",
                question: "Can you maintain a site that someone else originally built?",
                answer: "Often yes, depending on how it was built. We start with a quick audit to check code health, hosting access, and backups before taking over care.",
            },
            {
                id: "care-updates",
                question: "How do I request a price change, new banner, or page edit?",
                answer: "Just send the text or photo on WhatsApp or email. Routine updates are queued and shipped cleanly without you wrestling with dashboards.",
            },
            {
                id: "care-lockin",
                question: "Am I locked into a long-term care contract?",
                // confirm before launch: confirm notice period
                answer: "No. Monthly care is flexible—keep it while it saves you time, and pause or adjust whenever your business needs change.",
                confirmBeforeLaunch: true,
            },
        ],
    },
};

export const ADS_PANELS = [
    {
        id: "paid-ads",
        eyebrow: "Panel A · Paying to reach buyers",
        eyebrowClass: "bg-coral/20 border-coral text-orange",
        iconColorClass: "text-orange",
        title: "Paid ads and creatives",
        description: "Campaigns built around real enquiries—calls, WhatsApp chats, and store orders—not vanity clicks.",
        bullets: [
            "Google Search, Display & Local campaigns",
            "Social ad creatives & seasonal promo banners",
            "Conversion tracking on forms, calls & WhatsApp",
        ],
        footnote: "Ad spend goes directly to Google or Meta from your account.",
    },
    {
        id: "monetization",
        eyebrow: "Panel B · Earning from your traffic",
        eyebrowClass: "bg-cyan/15 border-cyan text-cyan",
        iconColorClass: "text-cyan",
        title: "Website ad monetization",
        description: "For news portals, directories, and content sites ready to earn steady ad revenue without wrecking readability.",
        bullets: [
            "AdSense and display ad setup with zero layout shift",
            "Direct sponsor banner slots (leaderboard & 300×250)",
            "Clean mobile reading flow so visitors stay longer",
        ],
        primaryHref: "/services/google-ads-and-monetization",
        primaryLabel: "Explore Ads & Monetization",
        secondaryHref: "/demos/news-portal",
        secondaryLabel: "Inspect news ad slots demo",
    },
];

export const WORK_FILTER_TABS = [
    { id: "all", label: "All" },
    { id: "builds", label: "Builds & capabilities" },
    { id: "demos", label: "Concept demos" },
];

export const SEO_CHECKLIST = [
    {
        id: "title",
        label: "Clear page title & main heading matching what buyers search",
        detail: "Avoid vague titles like 'Home'. State the business, service, and city.",
    },
    {
        id: "gbp",
        label: "Google Business Profile categories, hours & phone verified",
        detail: "Consistent name, address, hours, and WhatsApp/phone across site and Maps.",
    },
    {
        id: "schema",
        label: "Structured LocalBusiness metadata & XML sitemap",
        detail: "Helps search engines read service areas, hours, and pages without guesswork.",
    },
    {
        id: "mobile",
        label: "Fast phone-first layout with clean internal links",
        detail: "Lightweight pages keep mobile visitors reading instead of bouncing back.",
    },
    {
        id: "social-hub",
        label: "Dedicated landing pages for social & WhatsApp traffic",
        detail: "Turns one-off social clicks into bookmarkable, search-indexed pages.",
    },
];

export const CARE_TABS = [
    {
        id: "updates",
        label: "Content & products",
        tasks: [
            {
                title: "Seasonal banner & offer swap",
                frequency: "As requested",
                detail: "Update homepage promos, festival hours, or featured products via WhatsApp.",
            },
            {
                title: "Catalog & price list refresh",
                frequency: "Weekly / Monthly",
                detail: "Add new items, mark out-of-stock SKUs, and tidy product photos.",
            },
        ],
    },
    {
        id: "backups",
        label: "Backups & recovery",
        tasks: [
            {
                title: "Scheduled database & media backup",
                frequency: "Automated",
                detail: "Off-site restore snapshots verified before any major site update.",
            },
            {
                title: "Broken-link & form delivery test",
                frequency: "Monthly",
                detail: "Test contact forms, WhatsApp links, and critical buyer paths.",
            },
        ],
    },
    {
        id: "security",
        label: "Security & hosting",
        tasks: [
            {
                title: "Dependency & SSL certificate check",
                frequency: "Monthly",
                detail: "Keep packages patched, HTTPS clean, and admin access tight.",
            },
            {
                title: "DNS & domain renewal watch",
                frequency: "Ongoing",
                detail: "Avoid surprise domain or email routing outages.",
            },
        ],
    },
    {
        id: "speed",
        label: "Speed & reports",
        tasks: [
            {
                title: "Core Web Vitals & image weight pass",
                frequency: "Monthly",
                detail: "Catch bloated uploads before they slow down mobile visitors.",
            },
            {
                title: "Plain-English monthly summary",
                frequency: "Monthly",
                detail: "Short summary of updates completed, uptime notes, and next ideas.",
            },
        ],
    },
];
