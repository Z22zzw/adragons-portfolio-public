"use client";

import Wordmark from "./Wordmark";
import { GitHubIcon } from "./Icon";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type MouseEvent } from "react";
import type { Locale } from "@/lib/dictionaries";
import { navigation, profile, publicLinks, type PageId } from "@/lib/portfolio";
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
  const home = !pathWithoutLocale;
  const [pastCover, setPastCover] = useState(false);
  const github = publicLinks.find(link => link.id === "github")!;

  useEffect(() => {
    const cover = document.getElementById("cover");
    if (!home || !cover) {
      setPastCover(false);
      return;
    }
    const header = document.querySelector("header.site-header");
    const observer = new IntersectionObserver(([entry]) => {
      setPastCover(!entry.isIntersecting);
    }, { rootMargin: `-${(header?.clientHeight ?? 84) + 1}px 0px 0px` });
    observer.observe(cover);
    return () => observer.disconnect();
  }, [home]);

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
      if (window.innerWidth > 760) setMobileOpen(false);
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
      <header className={home && !pastCover && !mobileOpen ? "site-header night" : "site-header"}>
        <div className="page">
          <nav
            className="nav-row"
            aria-label={lang === "zh" ? "主导航" : "Primary navigation"}
          >
            <Link
              className="brand"
              onClick={() => {
                setMobileOpen(false);
                if (home) window.scrollTo({ top: 0 });
              }}
              href={localPath(lang, "home")}
              aria-label={
                lang === "zh"
                  ? "返回 Evan Ma 首页"
                  : "Return to Evan Ma home"
              }
            >
              <Wordmark />
            </Link>

            <div className="primary-nav">
              {navigation.filter(item => item.id !== "home").map((item) => {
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
              <a className="github" href={github.href} target="_blank" rel="noopener noreferrer">
                <GitHubIcon /> GitHub
              </a>
              <a className="contact" href={`mailto:${profile.email}`}>
                {lang === "zh" ? "联系我" : "Contact"}
              </a>
              <a
                className="language"
                href={switchHref}
                onClick={handleLanguageSwitch}
                aria-label={other === "en" ? "English" : "中文"}
                title={other === "en" ? "English" : "中文"}
              >
                {other === "en" ? "EN" : "中文"}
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
        inert={!mobileOpen} hidden={!mobileOpen}
      >
        <section className="mobile-group">
          <h2>{lang === "zh" ? "站内入口" : "Explore"}</h2>
          {navigation.map((item) => (
            <Link key={item.id} onClick={() => setMobileOpen(false)} href={localPath(lang, item.id)}>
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
