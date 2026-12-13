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
import { Note } from "./Note";
import styles from "./research.module.css";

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
    <main id="mainContent" className={styles.notebook}>
      <header className={styles.intro}>
        <h1>{c.title}</h1>
        <p>
          {lang === "zh"
            ? "做项目时，有些问题总会再遇到。我把试过的办法和还没想明白的地方记在这里。"
            : "These questions keep coming up in my projects. Here’s what I’ve tried and where I’m still stuck."}
        </p>
      </header>

      {researchQuestions.map((q, index) => {
        const relatedPosts = posts.filter((p) =>
          q.relatedArticleSlugs[lang]?.includes(p.slug),
        );
        return (
          <Note key={q.id} id={q.id} initiallyOpen={index === 0}>
            <summary className={styles.summary}>
              <h2>
                <span className={styles.index} aria-hidden="true">[{q.order}]</span>
                <span>{localized(q.title, lang)}</span>
                <span className={styles.toggle} aria-hidden="true" />
              </h2>
            </summary>
            <div className={styles.body}>
              <div className={styles.text}>
                <p>{localized(q.hypothesis, lang)}</p>
                <h3>{c.validation}</h3>
                <p>{localized(q.validation, lang)}</p>
                <div className={styles.openQuestion}>
                  <h3>{c.openQuestion}</h3>
                  <p>{localized(q.openQuestion, lang)}</p>
                </div>
              </div>
              <aside className={styles.references}>
                <h3>{c.relatedProjects}</h3>
                {q.relatedProjectIds.map((id) => {
                  const p = projectById(id);
                  return p ? (
                    <Link key={id} href={`/${lang}/projects/${id}`}>
                      {p.title}
                      <Arrow />
                    </Link>
                  ) : null;
                })}
                {relatedPosts.length > 0 && <h3>{c.relatedArticles}</h3>}
                {relatedPosts.map((p) => (
                  <Link key={p.slug} href={`/${lang}/devlog/${p.slug}`}>
                    {p.title}
                    <Arrow />
                  </Link>
                ))}
              </aside>
            </div>
          </Note>
        );
      })}
    </main>
  );
}

function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18"
      stroke="currentColor" strokeWidth="1.6" fill="none">
      <path d="M3 10h14m-6-6 6 6-6 6" />
    </svg>
  );
}
