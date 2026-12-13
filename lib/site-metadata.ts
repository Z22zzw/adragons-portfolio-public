import type { Metadata } from "next";
import type { Locale } from "@/lib/dictionaries";
import type { PageId } from "@/lib/portfolio";

export const SITE_URL = "https://longju.alantern.com";

const paths: Record<PageId, string> = {
  home: "",
  projects: "/projects",
  articles: "/articles",
  research: "/research",
};

export const localPath = (lang: Locale, page: PageId) =>
  `/${lang}${paths[page]}`;

export function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export function pageMetadata(
  lang: Locale,
  page: PageId,
  title: string,
  description: string,
): Metadata {
  const url = `${SITE_URL}${localPath(lang, page)}`;
  const metadataTitle = title.includes("Evan Ma")
    ? title
    : `${title} | Evan Ma`;

  return {
    title: { absolute: metadataTitle },
    description,
    alternates: {
      canonical: url,
      languages: {
        "zh-CN": `${SITE_URL}${localPath("zh", page)}`,
        en: `${SITE_URL}${localPath("en", page)}`,
        "x-default": `${SITE_URL}${localPath("en", page)}`,
      },
    },
    openGraph: {
      type: "website",
      title: metadataTitle,
      description,
      url,
      siteName: "Evan Ma",
      locale: lang === "zh" ? "zh_CN" : "en_US",
    },
    twitter: { title: metadataTitle, description },
  };
}
