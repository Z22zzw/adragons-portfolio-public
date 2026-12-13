import Link from "next/link";
import type { Locale } from "@/lib/dictionaries";
import { profile, publicLinks } from "@/lib/portfolio";
import { localPath } from "@/lib/site-metadata";

export function SiteFooter({ lang }: { lang: Locale }) {
  return (
    <footer className="site-footer">
      <div className="page footer-row">
        <Link href={localPath(lang, "home")}>© 2026 Evan Ma</Link>
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        <div className="footer-links">
          {publicLinks.filter(x => x.external).map(x => (
            <a key={x.id} href={x.href} target="_blank" rel="noopener noreferrer">
              {x.label} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
