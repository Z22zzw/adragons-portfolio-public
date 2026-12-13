"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { Locale } from "@/lib/dictionaries";
import type { PostChannel, PostMeta } from "@/lib/posts";
import { pageCopy } from "@/lib/portfolio";

type ArticleFilter = "all" | PostChannel;

interface ArticleIndexProps {
  lang: Locale;
  posts: PostMeta[];
}

const FILTERS: ArticleFilter[] = ["all", "tech", "build", "thinking"];

export function ArticleIndex({
  lang,
  posts,
}: ArticleIndexProps) {
  const searchParams = useSearchParams();
  const filter = normalizeFilter(searchParams.get("category"));

  return (
    <ArticleIndexView lang={lang} posts={posts} filter={filter} />
  );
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
  const labels: { id: ArticleFilter; label: string }[] = [
    { id: "all", label: c.all },
    { id: "tech", label: c.tech },
    { id: "build", label: c.build },
    { id: "thinking", label: c.thinking },
  ];
  const visible =
    filter === "all" ? posts : posts.filter((x) => x.channel === filter);
  return (
    <>
      <div
        className="filter-bar"
        aria-label={lang === "zh" ? "文章分类" : "Writing categories"}
      >
        {labels.map((x) => (
          <a
            key={x.id}
            className="filter-button"
            aria-current={filter === x.id ? "page" : undefined}
            href={filterHref(lang, x.id)}
          >
            {x.label}
          </a>
        ))}
      </div>
      <div className="article-list">
        {visible.length ? (
          visible.map((p) => (
            <Link
              className="article-row"
              key={p.slug}
              href={`/${lang}/devlog/${p.slug}`}
            >
              <time className="article-date">{p.date}</time>
              <span className="article-kind">
                {labels.find((x) => x.id === p.channel)?.label}
              </span>
              <strong className="article-row-title">{p.title}</strong>
              <span className="article-summary">{p.summary}</span>
            </Link>
          ))
        ) : (
          <p className="empty-state">{c.empty}</p>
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
