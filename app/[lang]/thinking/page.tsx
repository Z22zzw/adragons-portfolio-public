import { permanentRedirect } from "next/navigation";

export default async function ThinkingPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  permanentRedirect(`/${lang}/articles?category=thinking`);
}
