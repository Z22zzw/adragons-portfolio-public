import Link from "next/link";
import Image from "next/image";
import type { Locale } from "@/lib/dictionaries";
import type { PostMeta } from "@/lib/posts";
import {
  pageCopy,
  profile,
  projects,
  researchQuestions,
  localized,
} from "@/lib/portfolio";
import {
  localPath,
  serializeJsonLd,
  SITE_URL,
} from "@/lib/site-metadata";

export function HomeView({ lang, posts }: { lang: Locale; posts: PostMeta[] }) {
  const copy = pageCopy[lang].home;
  const featured = projects
    .filter((x) => x.featured)
    .sort((a, b) => a.order - b.order);
  const questions = [...researchQuestions].sort((a, b) => a.order - b.order);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Evan Ma",
        alternateName: "马龙驹",
        url: SITE_URL,
        email: `mailto:${profile.email}`,
        sameAs: ["https://github.com/aDragon0707", "https://x.com/Adragon021"],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Evan Ma",
        inLanguage: ["zh-CN", "en"],
      },
    ],
  };
  return (
    <main id="mainContent" className={lang === "zh" ? "cjk-safe" : ""}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <section className="home-hero">
        <div className="page">
          <div className="intro-shell">
            <header className="intro-heading">
              <h1 className="intro-title">{copy.greeting}</h1>
              <figure className="intro-portrait">
                <Image
                  src={profile.portrait}
                  alt={localized(profile.portraitAlt, lang)}
                  width={520}
                  height={693}
                  priority
                />
              </figure>
            </header>
            <div className="intro-copy">
              {profile.introduction[lang].map((p, i) =>
                i === 1 ? (
                  <p key={p} className="intro-thesis">
                    {lang === "zh" ? (
                      <>
                        我正在探索<strong>人与 AI 的协同进化</strong>。
                      </>
                    ) : (
                      <>
                        I am exploring how{" "}
                        <strong>people and AI can evolve together</strong>.
                      </>
                    )}
                  </p>
                ) : (
                  <p key={p}>{p}</p>
                ),
              )}
            </div>
          </div>
        </div>
      </section>
      <HomeSection
        label={copy.projectsLabel}
        title={copy.projectsTitle}
        action={copy.projectsAction}
        href={localPath(lang, "projects")}
      >
        <div className="ledger">
          {featured.map((p, i) => (
            <article className="project-preview" key={p.id}>
              <span className="item-index">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <p className="item-type">{localized(p.type, lang)}</p>
                <h3 className="item-title">
                  <Link href={`${localPath(lang, "projects")}#${p.id}`}>
                    {p.title}
                  </Link>
                </h3>
              </div>
              <p className="item-question">{localized(p.question, lang)}</p>
              <span className="status">{localized(p.status, lang)}</span>
            </article>
          ))}
        </div>
      </HomeSection>
      <HomeSection
        label={copy.articlesLabel}
        title={copy.articlesTitle}
        action={copy.articlesAction}
        href={localPath(lang, "articles")}
      >
        <div className="article-list">
          {posts.slice(0, 4).map((post) => (
            <Link
              className="article-row"
              href={`/${lang}/devlog/${post.slug}`}
              key={post.slug}
            >
              <time className="article-date">{post.date}</time>
              <span className="article-kind">
                {channel(post.channel, lang)}
              </span>
              <strong className="article-row-title">{post.title}</strong>
              <span className="article-summary">{post.summary}</span>
            </Link>
          ))}
        </div>
      </HomeSection>
      <HomeSection
        label={copy.researchLabel}
        title={copy.researchTitle}
        action={copy.researchAction}
        href={localPath(lang, "research")}
      >
        <div className="question-grid">
          {questions.map((q) => (
            <article className="question-preview" key={q.id}>
              <span className="item-index">
                Q{String(q.order).padStart(2, "0")}
              </span>
              <h3>
                <Link href={`${localPath(lang, "research")}#${q.id}`}>
                  {localized(q.title, lang)}
                </Link>
              </h3>
              <p>{localized(q.hypothesis, lang)}</p>
            </article>
          ))}
        </div>
      </HomeSection>
    </main>
  );
}
function HomeSection({
  label,
  title,
  action,
  href,
  children,
}: {
  label: string;
  title: string;
  action: string;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <section className="content-section">
      <div className="page section-grid">
        <p className="section-label">{label}</p>
        <div>
          <div className="section-header">
            <h2 className="section-title">{title}</h2>
            <Link className="section-action" href={href}>
              {action}
            </Link>
          </div>
          {children}
        </div>
      </div>
    </section>
  );
}
function channel(value: PostMeta["channel"], lang: Locale) {
  return lang === "zh"
    ? { tech: "技术博客", build: "构建记录", thinking: "个人思考" }[value]
    : { tech: "Technical", build: "Build log", thinking: "Reflection" }[value];
}
