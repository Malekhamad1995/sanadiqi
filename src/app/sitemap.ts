import type { MetadataRoute } from "next";

import { locales } from "@/content/site";
import { languageUrls, SITE_PATHS, SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return SITE_PATHS.flatMap((path) =>
    locales.map((lang) => ({ url: `${SITE_URL}/${lang}${path}`, alternates: { languages: languageUrls(path) } })),
  );
}
