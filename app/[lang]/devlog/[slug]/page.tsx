import { notFound } from "next/navigation";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getChannelLabel, getSortedPostsData, getPostData } from "@/lib/posts";
import { getDictionary, LOCALES, type Locale } from "@/lib/dictionaries";
import { pageCopy } from "@/lib/portfolio";
import { serializeJsonLd, SITE_URL } from "@/lib/site-metadata";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ lang: string; slug: string }>;
}

export async function generateStaticParams() {
  return LOCALES.flatMap((lang) =>
    getSortedPostsData(lang).map((p) => ({ lang, slug: p.slug })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang: rawLang, slug } = await params;
  const lang = rawLang as Locale;

  try {
    const { meta } = await getPostData(slug, lang);
    const otherLang: Locale = lang === "zh" ? "en" : "zh";
    const hasCompanion = getSortedPostsData(otherLang).some(
      (post) => post.slug === slug,
    );
    const url = `${SITE_URL}/${lang}/devlog/${slug}`;
    const languages: Record<string, string> = {
      [lang === "zh" ? "zh-CN" : "en"]: url,
      "x-default": hasCompanion
        ? `${SITE_URL}/en/devlog/${slug}`
        : url,
    };

    if (hasCompanion) {
      languages[otherLang === "zh" ? "zh-CN" : "en"] =
        `${SITE_URL}/${otherLang}/devlog/${slug}`;
    }

    return {
      title: meta.title,
      description: meta.summary,
      alternates: {
        canonical: url,
        languages,
      },
      openGraph: {
        type: "article",
        title: meta.title,
        description: meta.summary,
        url,
        siteName: "Evan Ma",
        publishedTime: meta.date,
        locale: lang === "zh" ? "zh_CN" : "en_US",
      },
      twitter: {
        title: meta.title,
        description: meta.summary,
      },
    };
  } catch {
    return {};
  }
}

export default async function PostPage({ params }: Props) {
  const { lang, slug } = await params;
  const locale = lang as Locale;
  const dict = getDictionary(lang).archive;
  let meta: Awaited<ReturnType<typeof getPostData>>["meta"];
  let content: string;
  try {
    ({ meta, content } = await getPostData(slug, locale));
  } catch {
    notFound();
  }

  const channelLabel = getChannelLabel(dict.channels, meta.channel);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: meta.title,
    description: meta.summary,
    datePublished: meta.date,
    inLanguage: lang === "zh" ? "zh-CN" : "en",
    author: { "@type": "Person", name: "Evan Ma", url: SITE_URL },
    url: `${SITE_URL}/${lang}/devlog/${slug}`,
    mainEntityOfPage: `${SITE_URL}/${lang}/devlog/${slug}`,
  };
  return (
    <main
      id="mainContent"
      className={`article-shell ${lang === "zh" ? "cjk-safe" : ""}`}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <div className="article-layout content-wrap">
        <nav
          className="article-kicker"
          aria-label={lang === "zh" ? "文章路径" : "Article path"}
        >
          <Link href={`/${lang}/articles`}>
            {pageCopy[locale].articles.title}
          </Link>
          <span aria-hidden="true">/</span>
          <span>{channelLabel}</span>
        </nav>
        <header className="article-header">
          <time dateTime={meta.date}>{meta.date}</time>
          <h1 className="article-title">{meta.title}</h1>
          {meta.summary && <p>{meta.summary}</p>}
          {meta.tags.length > 0 && (
            <div className="lab-tags">
              {meta.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          )}
        </header>
        <article className="devlog-prose prose">
          <MDXRemote source={content} />
        </article>
        <footer className="article-footer">
          <Link href={`/${lang}/articles`}>{dict.back}</Link>
        </footer>
      </div>
    </main>
  );
}
