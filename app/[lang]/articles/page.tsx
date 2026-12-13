import type { Metadata } from "next";
import { Suspense } from "react";
import type { Locale } from "@/lib/dictionaries";
import { getSortedPostsData } from "@/lib/posts";
import { pageCopy } from "@/lib/portfolio";
import { pageMetadata } from "@/lib/site-metadata";
import { ArticleIndex, ArticleIndexFallback } from "./ArticleIndex";
import styles from "./writing.module.css";

interface Props {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang: raw } = await params;
  const lang = raw as Locale;
  const c = pageCopy[lang].articles;
  return pageMetadata(lang, "articles", c.title, c.description);
}

export default async function ArticlesPage({ params }: Props) {
  const { lang: raw } = await params;
  const lang = raw as Locale;
  const c = pageCopy[lang].articles;
  const posts = getSortedPostsData(lang);

  return (
    <main id="mainContent" className={styles.archive}>
      <h1>{c.title}</h1>
      <Suspense fallback={<ArticleIndexFallback lang={lang} posts={posts} />}>
        <ArticleIndex lang={lang} posts={posts} />
      </Suspense>
    </main>
  );
}
