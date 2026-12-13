import { permanentRedirect } from "next/navigation";

export default async function DevlogPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  permanentRedirect(`/${lang}/articles`);
}
