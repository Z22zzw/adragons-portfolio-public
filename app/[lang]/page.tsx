import type { Metadata } from "next";
import { type Locale } from "@/lib/dictionaries";
import { getSortedPostsData } from "@/lib/posts";
import { pageCopy } from "@/lib/portfolio";
import { pageMetadata } from "@/lib/site-metadata";
import { HomeView } from "./home-sections";

interface Props {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang: raw } = await params;
  const lang = raw as Locale;
  const c = pageCopy[lang].home;
  return pageMetadata(lang, "home", c.title, c.description);
}

export default async function HomePage({ params }: Props) {
  const { lang: raw } = await params;
  const lang = raw as Locale;
  return <HomeView lang={lang} posts={getSortedPostsData(lang)} />;
}
