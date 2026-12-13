import Link from "next/link";
import type { Metadata } from "next";
import type { Locale } from "@/lib/dictionaries";
import {
  localized,
  pageCopy,
  projects,
  researchQuestions,
} from "@/lib/portfolio";
import { localPath, pageMetadata } from "@/lib/site-metadata";

interface Props {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang: raw } = await params;
  const lang = raw as Locale;
  const c = pageCopy[lang].projects;
  return pageMetadata(lang, "projects", c.title, c.description);
}

export default async function ProjectsPage({ params }: Props) {
  const { lang: raw } = await params;
  const lang = raw as Locale;
  const c = pageCopy[lang].projects;
  const core = projects.filter((x) => x.tier === "core");
  const other = projects.filter((x) => x.tier === "other");
  return (
    <main id="mainContent" className={lang === "zh" ? "cjk-safe" : ""}>
      <Masthead kicker={c.kicker} title={c.title} />
      <ProjectSection label={c.coreLabel} title={c.coreTitle}>
        {core.map((p, i) => (
          <ProjectCase key={p.id} project={p} index={i + 1} lang={lang} />
        ))}
      </ProjectSection>
      <ProjectSection label={c.otherLabel} title={c.otherTitle}>
        {other.map((p, i) => (
          <ProjectCase
            key={p.id}
            project={p}
            index={core.length + i + 1}
            lang={lang}
          />
        ))}
      </ProjectSection>
    </main>
  );
}

function Masthead({ kicker, title }: { kicker: string; title: string }) {
  return (
    <header className="page-masthead">
      <div className="page">
        <p className="page-kicker">{kicker}</p>
        <h1 className="page-title">{title}</h1>
      </div>
    </header>
  );
}

function ProjectSection({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="content-section">
      <div className="page section-grid">
        <p className="section-label">{label}</p>
        <div>
          <div className="section-header">
            <h2 className="section-title">{title}</h2>
          </div>
          <div className="case-list">{children}</div>
        </div>
      </div>
    </section>
  );
}

function ProjectCase({
  project: p,
  index,
  lang,
}: {
  project: (typeof projects)[number];
  index: number;
  lang: Locale;
}) {
  const copy = pageCopy[lang].projects;
  const related = researchQuestions.filter((q) =>
    q.relatedProjectIds.includes(p.id),
  );
  return (
    <article className="case" id={p.id}>
      <header className="case-head">
        <span className="item-index">{String(index).padStart(2, "0")}</span>
        <div>
          <p className="item-type">{localized(p.type, lang)}</p>
          <h3 className="item-title">{p.title}</h3>
        </div>
        <p className="item-question">{localized(p.question, lang)}</p>
      </header>
      <div className="case-body">
        <div />
        <div className="case-meta">
          <span className="status">{localized(p.status, lang)}</span>
          <div className="tags">
            {p.tags.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </div>
        <div className="case-content">
          <dl className="case-details">
            <div>
              <dt>{copy.built}</dt>
              <dd>{localized(p.built, lang)}</dd>
            </div>
            <div>
              <dt>{copy.boundary}</dt>
              <dd>{localized(p.boundary, lang)}</dd>
            </div>
          </dl>
          <div className="related-links">
            {p.links.map((x) => (
              <a
                key={x.href}
                href={x.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {localized(x.label, lang)} ↗
              </a>
            ))}
            {related.map((q) => (
              <Link key={q.id} href={`${localPath(lang, "research")}#${q.id}`}>
                {copy.related} Q{String(q.order).padStart(2, "0")}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
