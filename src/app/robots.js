import { getCanonicalBaseUrl } from "@/data/site";
export default function robots() {
    const baseUrl = getCanonicalBaseUrl();
    return {
        rules: [
            {
                userAgent: "*",
                allow: "/",
                disallow: ["/api/", "/demos/"],
            },
        ],
        sitemap: `${baseUrl}/sitemap.xml`,
    };
}
