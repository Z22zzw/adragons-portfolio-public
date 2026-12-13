"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type MouseEvent } from "react";
import type { Locale } from "@/lib/dictionaries";
import { navigation, publicLinks, type PageId } from "@/lib/portfolio";
import { localPath } from "@/lib/site-metadata";

interface NavProps {
  lang: Locale;
  otherArticleSlugs: string[];
}

const ARTICLE_FILTERS = new Set(["all", "tech", "build", "thinking"]);

export default function Nav({ lang, otherArticleSlugs }: NavProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const other: Locale = lang === "zh" ? "en" : "zh";
  const pathWithoutLocale = pathname.replace(/^\/(zh|en)/, "") || "";
  const articleSlug = pathWithoutLocale.match(/^\/devlog\/([^/]+)$/)?.[1];
  const switchHref =
    articleSlug && !otherArticleSlugs.includes(articleSlug)
      ? localPath(other, "articles")
      : `/${other}${pathWithoutLocale}`;

  const handleLanguageSwitch = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.button !== 0 ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      pathWithoutLocale !== "/articles"
    ) {
      return;
    }

    const category = new URLSearchParams(window.location.search).get(
      "category",
    );
    if (!category || !ARTICLE_FILTERS.has(category)) return;

    event.preventDefault();
    window.location.assign(
      `${switchHref}?category=${encodeURIComponent(category)}`,
    );
  };

  useEffect(() => setMobileOpen(false), [pathname]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", mobileOpen);
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.classList.remove("menu-open");
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [mobileOpen]);

  useEffect(() => {
    const closeOnDesktop = () => {
      if (window.innerWidth > 980) setMobileOpen(false);
    };

    const observer = new ResizeObserver(closeOnDesktop);
    observer.observe(document.documentElement);
    window.addEventListener("resize", closeOnDesktop);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", closeOnDesktop);
    };
  }, []);

  return (
    <>
      <header className="site-header">
        <div className="page">
          <nav
            className="nav-row"
            aria-label={lang === "zh" ? "主导航" : "Primary navigation"}
          >
            <Link
              className="brand"
              href={localPath(lang, "home")}
              aria-label={
                lang === "zh"
                  ? "返回 Evan Ma 首页"
                  : "Return to Evan Ma home"
              }
            >
              <span className="brand-mark" aria-hidden="true" />
              <span>Evan Ma</span>
            </Link>

            <div className="primary-nav">
              {navigation.map((item) => {
                const isActive = active(item.id, pathname, lang);
                return (
                  <Link
                    key={item.id}
                    className={`nav-link ${isActive ? "is-active" : ""}`}
                    aria-current={isActive ? "page" : undefined}
                    href={localPath(lang, item.id)}
                  >
                    {item.label[lang]}
                  </Link>
                );
              })}
            </div>

            <div className="nav-tools">
              {publicLinks
                .filter((link) => !link.footerOnly)
                .map((link) => (
                  <a
                    key={link.id}
                    className="tool-link tool-link--icon"
                    href={link.href}
                    aria-label={link.label}
                    title={link.label}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                  >
                    <Icon name={link.id} />
                  </a>
                ))}
              <a
                className="tool-link tool-link--text"
                href={switchHref}
                onClick={handleLanguageSwitch}
                aria-label={other === "en" ? "English" : "中文"}
                title={other === "en" ? "English" : "中文"}
              >
                {other === "en" ? "EN" : "中"}
              </a>
            </div>

            <button
              className="mobile-toggle"
              type="button"
              aria-expanded={mobileOpen}
              aria-controls="mobilePanel"
              aria-label={
                mobileOpen
                  ? lang === "zh"
                    ? "关闭菜单"
                    : "Close menu"
                  : lang === "zh"
                    ? "打开菜单"
                    : "Open menu"
              }
              onClick={() => setMobileOpen((open) => !open)}
            >
              <span />
            </button>
          </nav>
        </div>
      </header>

      <div
        className={`mobile-panel ${mobileOpen ? "is-open" : ""}`}
        id="mobilePanel"
        aria-hidden={!mobileOpen}
      >
        <section className="mobile-group">
          <h2>{lang === "zh" ? "站内入口" : "Explore"}</h2>
          {navigation.map((item) => (
            <Link key={item.id} href={localPath(lang, item.id)}>
              <span>{item.label[lang]}</span>
              <span aria-hidden="true">→</span>
            </Link>
          ))}
        </section>
        <section className="mobile-group">
          <h2>{lang === "zh" ? "公开链接" : "Links"}</h2>
          {publicLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
            >
              <span>{link.label}</span>
              <span aria-hidden="true">{link.external ? "↗" : "→"}</span>
            </a>
          ))}
          <a href={switchHref} onClick={handleLanguageSwitch}>
            <span>{other === "en" ? "English" : "中文"}</span>
            <span aria-hidden="true">→</span>
          </a>
        </section>
      </div>
    </>
  );
}

function active(id: PageId, pathname: string, lang: Locale) {
  const base = localPath(lang, id);
  if (id === "articles" && pathname.startsWith(`/${lang}/devlog/`)) {
    return true;
  }
  return id === "home" ? pathname === base : pathname.startsWith(base);
}

function Icon({ name }: { name: string }) {
  if (name === "x") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="M19.4 2.5h2.9l-7.8 8.9L24 21.5h-7.1l-5.5-7.2-6.2 7.2H2.3l8.3-9.5L1 2.5h7.3l5.3 6.8 5.8-6.8Zm-2.5 16h2L6.9 4.8h-2l12 13.7Z" />
      </svg>
    );
  }

  if (name === "email") {
    return (
      <svg className="mail-icon" aria-hidden="true" viewBox="0 0 24 24">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.4-4-1.4-.6-1.4-1.4-1.8-1.4-1.8-1.1-.8.1-.8.1-.8 1.2.1 1.9 1.3 1.9 1.3 1.1 1.9 2.9 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0C16.9 4.7 18 5 18 5c.6 1.6.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.8c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" />
    </svg>
  );
}
