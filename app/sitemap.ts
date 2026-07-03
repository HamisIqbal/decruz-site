import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site";

// Required for metadata routes under `output: "export"`.
export const dynamic = "force-static";

// Emitted as a static /sitemap.xml at build time (works with output: "export").
// Keep in sync with the routes under app/. Priority ranks the money pages first.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const routes: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/services", priority: 0.9 },
    { path: "/projects", priority: 0.9 },
    { path: "/about", priority: 0.8 },
    { path: "/onboarding", priority: 0.5 },
    { path: "/setting-expectations", priority: 0.4 },
    { path: "/privacy-policy", priority: 0.3 },
    { path: "/terms", priority: 0.3 },
  ];

  return routes.map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency: "monthly",
    priority,
  }));
}
