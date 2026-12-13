import type { MetadataRoute } from "next";
import { LOCALES } from "@/lib/dictionaries";
import { getSortedPostsData } from "@/lib/posts";
import { navigation, projects } from "@/lib/portfolio";
import { localPath, SITE_URL } from "@/lib/site-metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = LOCALES.flatMap((lang) =>
    navigation.map((x) => ({
      url: `${SITE_URL}${localPath(lang, x.id)}`,
      lastModified: now,
      changeFrequency:
        x.id === "home" ? ("weekly" as const) : ("monthly" as const),
      priority: x.id === "home" ? 1 : 0.8,
    })),
  );

  const posts = LOCALES.flatMap((lang) =>
    getSortedPostsData(lang).map((p) => ({
      url: `${SITE_URL}/${lang}/devlog/${p.slug}`,
      lastModified: new Date(p.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  );

  const cases = LOCALES.flatMap((lang) =>
    projects.map(({ id }) => ({
      url: `${SITE_URL}${localPath(lang, "projects")}/${id}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  );

  return [...pages, ...cases, ...posts];
}
