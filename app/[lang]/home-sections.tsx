import Orbit from "./Orbit";
import Link from "next/link";
import ProjectArt from "@/components/ProjectArt";
import type { Locale } from "@/lib/dictionaries";
import type { PostMeta } from "@/lib/posts";
import { pageCopy, profile, projects, publicLinks, researchQuestions } from "@/lib/portfolio";
import { localPath, serializeJsonLd, SITE_URL } from "@/lib/site-metadata";
import Trip from "./Trip";
import s from "./home.module.css";

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor"
      strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 12h16m-7-7 7 7-7 7" />
    </svg>
  );
}

export function HomeView({ lang, posts }: { lang: Locale; posts: PostMeta[] }) {
  const zh = lang === "zh";
  const copy = pageCopy[lang].home;
  const featured = projects.filter(p => p.featured).sort((a,b) => a.order - b.order);
  const selections = projects.filter(p => p.id !== "journease")
    .sort((a,b) => Number(b.featured) - Number(a.featured) || a.order - b.order)
    .slice(0,3);
  const topics: Record<string, string> = zh
    ? { journease: "AI 旅行规划", "agent-flight-recorder": "AI 任务复查", "ielts-assistant": "雅思写作" }
    : { journease: "Trip planning", "agent-flight-recorder": "AI review", "ielts-assistant": "IELTS writing" };
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: profile.name,
        alternateName: profile.chineseName,
        url: SITE_URL,
        email: `mailto:${profile.email}`,
        sameAs: publicLinks.filter(x => x.external).map(x => x.href),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: profile.name,
        inLanguage: ["zh-CN", "en"],
      },
    ],
  };

  return (
    <main id="mainContent">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}/>
      <section id="cover" className={s.hero}>
        <Orbit lang={lang} />
        <div className={s.intro}>
          <div className={s.role}>{zh ? "AI 应用开发者" : "AI application developer"}</div>
          <h1>{copy.greeting}{zh && <em lang="en">{profile.name}</em>}</h1>
          <p>{profile.introduction[lang].map(line => <span key={line}>{line}</span>)}</p>
        </div>
        <nav className={s.contents} aria-label={copy.projectsTitle}>
          {featured.map(p => (
            <Link href={`/${lang}/projects/${p.id}`} key={p.id}>
              <span>{p.title}</span>
              <span className={s.leader} />
              <span>{topics[p.id] ?? p.type[lang]}</span>
              <Arrow />
            </Link>
          ))}
        </nav>
        <a className={s.descend} href="#work" aria-label={copy.projectsTitle}><Arrow /></a>
      </section>

      <section className={`page ${s.section}`} id="work">
        <header className={s.heading}>
          <h2>{copy.projectsTitle}</h2>
          <Link href={localPath(lang,"projects")}>{copy.projectsAction} <Arrow /></Link>
        </header>
        <Trip lang={lang}/>
        <div className={s.gallery}>
          {selections.map(p => (
            <article key={p.id}>
              <Link href={`/${lang}/projects/${p.id}`} className={s.entry}>
                <div className={s.art}><ProjectArt id={p.id} lang={lang}/></div>
                <h3>{p.title} <Arrow /></h3>
                <p>{p.summary[lang]}</p>
              </Link>
            </article>
          ))}
        </div>
      </section>
      <section className={`page ${s.section} ${s.list}`}>
        <header className={s.heading}>
          <h2>{copy.articlesTitle}</h2>
          <Link href={localPath(lang,"articles")}>{copy.articlesAction} <Arrow /></Link>
        </header>
        <div className={s.stories}>
          {posts.slice(0,3).map(p => (
            <Link key={p.slug} href={`/${lang}/devlog/${p.slug}`}>
              <time dateTime={p.date}>{p.date}</time>
              <h3>{p.title}</h3>
              <Arrow />
            </Link>
          ))}
        </div>
      </section>
      <section className={`page ${s.section} ${s.list}`}>
        <header className={s.heading}>
          <h2>{copy.researchTitle}</h2>
          <Link href={localPath(lang,"research")}>{copy.researchAction} <Arrow /></Link>
        </header>
        <div className={s.questions}>
          {researchQuestions.map(q => (
            <Link key={q.id} href={`/${lang}/research#${q.id}`}>
              {q.title[lang]} <Arrow />
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
