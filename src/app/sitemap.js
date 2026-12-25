import { getCanonicalBaseUrl } from "@/data/site";
import { SERVICE_PAGES } from "@/data/services";

export default function sitemap() {
  const baseUrl = getCanonicalBaseUrl();
  const routes = [
    "/",
    ...Object.keys(SERVICE_PAGES).map((slug) => `/services/${slug}`),
    "/privacy-policy",
    "/terms",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route.startsWith("/services") ? 0.85 : 0.4,
  }));
}
