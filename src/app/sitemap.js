import { getCanonicalBaseUrl } from "@/data/site";
import { PILLARS } from "@/data/content";
export default function sitemap() {
    const baseUrl = getCanonicalBaseUrl();
    const routes = [
        "/",
        ...Object.values(PILLARS).map((pillar) => pillar.href),
        "/privacy-policy",
        "/terms",
    ];
    return routes.map((route) => ({
        url: `${baseUrl}${route}`,
        changeFrequency: route === "/" ? "weekly" : "monthly",
        priority: route === "/" ? 1 : route.startsWith("/services") ? 0.85 : 0.4,
    }));
}
