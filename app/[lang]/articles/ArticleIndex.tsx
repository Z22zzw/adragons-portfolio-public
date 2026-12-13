"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { Locale } from "@/lib/dictionaries";
import type { PostChannel, PostMeta } from "@/lib/posts";
import { pageCopy } from "@/lib/portfolio";
import { articleIntro } from "./articleIntro";
import styles from "./writing.module.css";

type ArticleFilter = "all" | PostChannel;

interface ArticleIndexProps {
  lang: Locale;
  posts: PostMeta[];
}

const FILTERS: ArticleFilter[] = ["all", "tech", "build", "thinking"];

export function ArticleIndex({ lang, posts }: ArticleIndexProps) {
  const searchParams = useSearchParams();
  const filter = normalizeFilter(searchParams.get("category"));

  return <ArticleIndexView lang={lang} posts={posts} filter={filter} />;
}

export function ArticleIndexFallback({ lang, posts }: ArticleIndexProps) {
  return <ArticleIndexView lang={lang} posts={posts} filter="all" />;
}

function ArticleIndexView({
  lang,
  posts,
  filter,
}: ArticleIndexProps & {
  filter: ArticleFilter;
}) {
  const c = pageCopy[lang].articles;
  const visible =
    filter === "all" ? posts : posts.filter((x) => x.channel === filter);
  return (
    <>
      <nav
        className={styles.filters}
        aria-label={lang === "zh" ? "文章分类" : "Writing categories"}
      >
        {FILTERS.map((category) => (
          <Link
            key={category}
            scroll={false}
            aria-current={filter === category ? "page" : undefined}
            href={filterHref(lang, category)}
          >
            {c[category]}
          </Link>
        ))}
      </nav>
      <div className={styles.list} aria-live="polite">
        {visible.length ? (
          visible.map((p) => (
            <Link
              className={styles.entry}
              key={p.slug}
              href={`/${lang}/devlog/${p.slug}`}
            >
              <span className={styles.meta}>
                <span>{c[p.channel]}</span>
                <time dateTime={p.date}>{p.date}</time>
              </span>
              <h2>{p.title}</h2>
              <p>{articleIntro(p, lang)}</p>
              <svg aria-hidden="true" className={styles.arrow} width="24" height="24" viewBox="0 0 24 24">
                <path d="M3 12H21M13 4l8 8-8 8" stroke="currentColor" strokeWidth="1.6" fill="none" />
              </svg>
            </Link>
          ))
        ) : (
          <p>{c.empty}</p>
        )}
      </div>
    </>
  );
}

function normalizeFilter(value: string | null): ArticleFilter {
  return FILTERS.includes(value as ArticleFilter)
    ? (value as ArticleFilter)
    : "all";
}

function filterHref(lang: Locale, filter: ArticleFilter) {
  const path = `/${lang}/articles`;
  return filter === "all" ? path : `${path}?category=${filter}`;
}
