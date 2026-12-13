import Link from "next/link";
import type { Locale } from "@/lib/dictionaries";
import { navigation, profile, publicLinks } from "@/lib/portfolio";
import { localPath } from "@/lib/site-metadata";

export function SiteFooter({ lang }: { lang: Locale }) {
  return (
    <footer className="site-footer">
      <div className="page footer-top">
        <div className="footer-identity">
          <h2>Evan Ma</h2>
          <p>
            {lang === "zh"
              ? "项目、文章和研究问题，记录我如何探索人与 AI 的协同进化。"
              : "Projects, writing, and research questions on how people and AI can evolve together."}
          </p>
        </div>
        <div className="footer-column">
          <h3>{lang === "zh" ? "站内入口" : "Explore"}</h3>
          {navigation.map((x) => (
            <Link key={x.id} href={localPath(lang, x.id)}>
              {x.label[lang]}
            </Link>
          ))}
        </div>
        <div className="footer-column">
          <h3>{lang === "zh" ? "公开身份" : "Links"}</h3>
          {publicLinks.map((x) => (
            <a
              key={x.id}
              href={x.href}
              target={x.external ? "_blank" : undefined}
              rel={x.external ? "noopener noreferrer" : undefined}
            >
              {x.label}
            </a>
          ))}
        </div>
      </div>
      <div className="page footer-bottom">
        <span>© 2026 Evan Ma</span>
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
      </div>
    </footer>
  );
}
