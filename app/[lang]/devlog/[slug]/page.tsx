import { notFound } from "next/navigation";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { getChannelLabel, getSortedPostsData, getPostData } from "@/lib/posts";
import { getDictionary, LOCALES, type Locale } from "@/lib/dictionaries";
import { pageCopy } from "@/lib/portfolio";
import { serializeJsonLd, SITE_URL } from "@/lib/site-metadata";
import type { Metadata } from "next";
import { articleIntro } from "../../articles/articleIntro";
import { ArticleDiagram } from "./ArticleDiagram";
import styles from "./reader.module.css";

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
    <main id="mainContent" className={styles.reader}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <div className={styles.progress} aria-hidden="true" />
      <article>
        <nav
          className={styles.trail}
          aria-label={lang === "zh" ? "文章路径" : "Article path"}
        >
          <Link href={`/${lang}/articles`}>
            <span aria-hidden="true">← </span>{pageCopy[locale].articles.title}
          </Link>
          <span aria-hidden="true">/</span>
          <Link href={`/${lang}/articles?category=${meta.channel}`}>{channelLabel}</Link>
          <time dateTime={meta.date}>{meta.date}</time>
        </nav>
        <header className={styles.heading}>
          <h1>
            {locale === "zh" && meta.title.includes("：") ? (
              <>
                {meta.title.slice(0, meta.title.indexOf("：") + 1)}
                <br />
                {meta.title.slice(meta.title.indexOf("：") + 1)}
              </>
            ) : meta.title}
          </h1>
          {meta.summary && <p>{articleIntro(meta, locale)}</p>}
        </header>
        <ArticleDiagram slug={slug} lang={locale} />
        <div className={styles.prose}>
          <MDXRemote
            source={content}
            options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
          />
        </div>
        <footer className={styles.footer}>
          {meta.tags.length > 0 && (
            <div className={styles.tags}>
              {meta.tags.map((tag) => (
                <span key={tag}>#{tag}</span>
              ))}
            </div>
          )}
          <div>
            <Link href={`/${lang}/articles`}>← {dict.back}</Link>
            <a href="#mainContent">{lang === "zh" ? "回到顶部" : "Back to top"} ↑</a>
          </div>
        </footer>
      </article>
    </main>
  );
}
