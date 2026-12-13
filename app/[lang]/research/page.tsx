import Link from "next/link";
import type { Metadata } from "next";
import type { Locale } from "@/lib/dictionaries";
import { getSortedPostsData } from "@/lib/posts";
import {
  localized,
  pageCopy,
  projectById,
  researchQuestions,
} from "@/lib/portfolio";
import { pageMetadata } from "@/lib/site-metadata";

interface Props {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang: raw } = await params;
  const lang = raw as Locale;
  const c = pageCopy[lang].research;
  return pageMetadata(lang, "research", c.title, c.description);
}

export default async function ResearchPage({ params }: Props) {
  const { lang: raw } = await params;
  const lang = raw as Locale;
  const c = pageCopy[lang].research;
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
          <div className="research-list">
            {researchQuestions.map((q) => {
              const relatedPosts = posts.filter((p) =>
                q.relatedArticleSlugs[lang]?.includes(p.slug),
              );
              return (
                <article className="research-entry" id={q.id} key={q.id}>
                  <header className="research-head">
                    <span className="item-index">
                      Q{String(q.order).padStart(2, "0")}
                    </span>
                    <h2 className="research-title">
                      {localized(q.title, lang)}
                    </h2>
                  </header>
                  <div className="research-body">
                    <div />
                    <div className="research-content">
                      <dl className="research-facts">
                        <div>
                          <dt>{c.hypothesis}</dt>
                          <dd>{localized(q.hypothesis, lang)}</dd>
                        </div>
                        <div>
                          <dt>{c.validation}</dt>
                          <dd>{localized(q.validation, lang)}</dd>
                        </div>
                        <div>
                          <dt>{c.openQuestion}</dt>
                          <dd>{localized(q.openQuestion, lang)}</dd>
                        </div>
                      </dl>
                      <aside>
                        <Relation label={c.relatedProjects}>
                          {q.relatedProjectIds.map((id) => {
                            const p = projectById(id);
                            return p ? (
                              <Link key={id} href={`/${lang}/projects#${id}`}>
                                {p.title}
                              </Link>
                            ) : null;
                          })}
                        </Relation>
                        <Relation label={c.relatedArticles}>
                          {relatedPosts.map((p) => (
                            <Link
                              key={p.slug}
                              href={`/${lang}/devlog/${p.slug}`}
                            >
                              {p.title}
                            </Link>
                          ))}
                        </Relation>
                      </aside>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}

function Relation({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section className="relation-group">
      <p className="relation-label">{label}</p>
      <div className="related-links">{children}</div>
    </section>
  );
}
