import type { Metadata } from "next";
import { Suspense } from "react";
import type { Locale } from "@/lib/dictionaries";
import { getSortedPostsData } from "@/lib/posts";
import { pageCopy } from "@/lib/portfolio";
import { pageMetadata } from "@/lib/site-metadata";
import { ArticleIndex, ArticleIndexFallback } from "./ArticleIndex";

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
    <main id="mainContent" className={lang === "zh" ? "cjk-safe" : ""}>
      <header className="page-masthead">
        <div className="page">
          <p className="page-kicker">{c.kicker}</p>
          <h1 className="page-title">{c.title}</h1>
        </div>
      </header>
      <section className="content-section">
        <div className="page section-grid">
          <p className="section-label">01 / {c.title}</p>
          <div>
            <Suspense
              fallback={<ArticleIndexFallback lang={lang} posts={posts} />}
            >
              <ArticleIndex lang={lang} posts={posts} />
            </Suspense>
          </div>
        </div>
      </section>
    </main>
  );
}
