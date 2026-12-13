import type { Metadata } from "next";
import { LOCALES, type Locale } from "@/lib/dictionaries";
import Nav from "@/components/Nav";
import { SiteFooter } from "@/components/SiteFooter";
import { getSortedPostsData } from "@/lib/posts";
import { pageCopy } from "@/lib/portfolio";
import { SITE_URL } from "@/lib/site-metadata";
import "../globals.css";

interface LangLayoutProps {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: Pick<LangLayoutProps, "params">): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang = rawLang as Locale;
  const copy = pageCopy[lang].home;

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: copy.title,
      template: "%s | Evan Ma",
    },
    description: copy.description,
    openGraph: {
      type: "website",
      siteName: "Evan Ma",
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function LangLayout({
  children,
  params,
}: LangLayoutProps) {
  const { lang: rawLang } = await params;
  const lang = rawLang as Locale;
  const otherLang: Locale = lang === "zh" ? "en" : "zh";
  const otherArticleSlugs = getSortedPostsData(otherLang).map(
    (post) => post.slug,
  );

  return (
    <html
      lang={lang === "zh" ? "zh-CN" : "en"}
      data-scroll-behavior="smooth"
    >
      <body className="text-[color:var(--ink)] antialiased">
        <div className="unified-theme">
          <Nav lang={lang} otherArticleSlugs={otherArticleSlugs} />
          {children}
          <SiteFooter lang={lang} />
        </div>
      </body>
    </html>
  );
}
