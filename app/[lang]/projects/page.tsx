import Link from "next/link";
import type { Metadata } from "next";
import type { Locale } from "@/lib/dictionaries";
import { pageCopy } from "@/lib/portfolio";
import { localPath, pageMetadata } from "@/lib/site-metadata";
import ProjectArt from "@/components/ProjectArt";
import { portfolio } from "./cases";
import styles from "./projects.module.css";

interface Props {
  params: Promise<{ lang: Locale }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const c = pageCopy[lang].projects;
  return pageMetadata(lang, "projects", c.title, c.description);
}

export default async function ProjectsPage({ params }: Props) {
  const { lang } = await params;
  const zh = lang === "zh";

  return (
    <main id="mainContent" className={styles.archive}>
      <header className={styles.heading}>
        <h1>{pageCopy[lang].projects.title}</h1>
        <fieldset className={styles.view}>
          <legend className="sr-only">{zh ? "项目显示方式" : "Project view"}</legend>
          <label>
            <input type="radio" name="view" value="grid" defaultChecked className="sr-only" />
            <span>
              <svg viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
                <path d="M1 1h7v7H1zM10 1h7v7h-7zM1 10h7v7H1zM10 10h7v7h-7z"/>
              </svg>
              {zh ? "画廊" : "Gallery"}
            </span>
          </label>
          <label>
            <input type="radio" name="view" value="list" className="sr-only" />
            <span>
              <svg viewBox="0 0 18 18" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M1 3h16M1 9h16M1 15h16"/>
              </svg>
              {zh ? "列表" : "List"}
            </span>
          </label>
        </fieldset>
      </header>

      <div className={styles.gallery}>
        {portfolio.map((p, index) => (
          <article key={p.id} id={p.id} className={styles.entry}>
            <Link className={styles.project} href={`${localPath(lang, "projects")}/${p.id}`}>
              <div className={styles.art} aria-hidden="true">
                <ProjectArt id={p.id} lang={lang} preload={index < 2} />
              </div>
              <div className={styles.caption}>
                <h2>{zh && p.id === "journease" ? "旅易思 Journease" : p.title}</h2>
                <p>{p.summary[lang]}</p>
              </div>
              <span className={styles.arrow} aria-hidden="true">→</span>
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}
