import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ProjectArt from "@/components/ProjectArt";
import type { Locale } from "@/lib/dictionaries";
import { projectById, researchQuestions } from "@/lib/portfolio";
import { localPath, pageMetadata, SITE_URL } from "@/lib/site-metadata";
import { diagrams, portfolio } from "../cases";
import Illustration from "../Drawing";
import styles from "../projects.module.css";

interface Props {
  params: Promise<{ lang: Locale; id: string }>;
}

export function generateStaticParams() {
  return portfolio.map(({ id }) => ({ id }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, id } = await params;
  const p = projectById(id);
  if (!p) notFound();
  const metadata = pageMetadata(lang, "projects", p.title, p.summary[lang]);
  const url = (locale: Locale) => `${SITE_URL}${localPath(locale, "projects")}/${id}`;
  return {
    ...metadata,
    alternates: {
      canonical: url(lang),
      languages: { "zh-CN": url("zh"), en: url("en"), "x-default": url("en") },
    },
    openGraph: { ...metadata.openGraph, url: url(lang) },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { lang, id } = await params;
  const p = projectById(id);
  if (!p) notFound();

  const zh = lang === "zh";
  const related = researchQuestions.filter((q) => q.relatedProjectIds.includes(id));
  const next = portfolio[(portfolio.indexOf(p) + 1) % portfolio.length];
  const indexPath = localPath(lang, "projects");

  return (
    <main id="mainContent" className={styles.detail}>
      <Link className={styles.back} href={`${indexPath}#${id}`}>
        <span aria-hidden="true">←</span> {zh ? "全部作品" : "All projects"}
      </Link>
      <article>
        <header className={styles.hero}>
          <div className={styles.introduction}>
            <p className={styles.type}>{p.type[lang]} <span>·</span> {p.status[lang]}</p>
            <h1>{zh && id === "journease" ? "旅易思 Journease" : p.title}</h1>
            <p className={styles.summary}>{p.summary[lang]}</p>
            <div className={styles.links}>
              {p.links.map((link) => link.href.startsWith(`${SITE_URL}/`) ? (
                <Link key={link.href} href={link.href.slice(SITE_URL.length)}>
                  {link.label[lang]}{!zh ? " (中文)" : ""} <span aria-hidden="true">→</span>
                </Link>
              ) : (
                <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label[lang]} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
          <div className={styles.art} aria-hidden="true">
            <ProjectArt id={p.id} lang={lang} preload />
          </div>
        </header>

        <section className={styles.explainer}>
          <h2>{p.question[lang]}</h2>
          <p>{p.built[lang]}</p>
          {diagrams[id] && (
            <figure className={styles.diagram}>
              <figcaption>{zh ? "流程示例" : "Example workflow"}</figcaption>
              <ol>
                {diagrams[id].map(([name, title, description]) => (
                  <li key={name}>
                    <Illustration name={name} />
                    <div>
                      <h3>{title[lang]}</h3>
                      <p>{description[lang]}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </figure>
          )}
          <h2>{zh ? "还需要验证什么？" : "What still needs testing?"}</h2>
          <p>{p.boundary[lang]}</p>
          {related.map((q) => (
            <Link key={q.id} className={styles.related} href={`${localPath(lang, "research")}#${q.id}`}>
              <span>{zh ? "相关思考" : "Related research"}</span>
              {q.title[lang]} <span aria-hidden="true">→</span>
            </Link>
          ))}
        </section>
      </article>

      <nav className={styles.next} aria-label={zh ? "浏览项目" : "Browse projects"}>
        <Link href={`${indexPath}/${next.id}`}>
          <span>{zh ? "下一个项目" : "Next project"}</span>
          <strong>{next.title} <span aria-hidden="true">→</span></strong>
        </Link>
      </nav>
    </main>
  );
}
