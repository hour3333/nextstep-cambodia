import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { getI18n } from "@/lib/i18n/server";
import { getDataset } from "@/lib/data/repository";
import { formatDate, localized } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Notice } from "@/components/ui/section";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [{ slug }, { locale }, ds] = await Promise.all([params, getI18n(), getDataset()]);
  const n = ds.news.find((x) => x.slug === slug);
  return n ? { title: localized(n, "title", locale)!, description: localized(n, "summary", locale)! } : {};
}

export default async function NewsArticle({ params }: Props) {
  const [{ slug }, { t, locale }, ds] = await Promise.all([params, getI18n(), getDataset()]);
  const n = ds.news.find((x) => x.slug === slug);
  if (!n) notFound();
  const uni = n.university_id ? ds.universities.find((u) => u.id === n.university_id) : null;
  return (
    <article className="container-page max-w-3xl py-12">
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-ink-subtle"><Link href="/news" className="hover:text-accent">{t.nav.news}</Link></nav>
      <div className="flex flex-wrap items-center gap-2 text-sm text-ink-subtle">
        <Badge tone="accent">{t.news.categories[n.category]}</Badge>
        {n.is_demo && <Badge tone="warning">{t.trust.demo}</Badge>}
        <span>{t.news.published}: <time dateTime={n.published_at}>{formatDate(n.published_at, locale)}</time></span>
      </div>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">{localized(n, "title", locale)}</h1>
      <p className="mt-4 text-lg text-ink-muted">{localized(n, "summary", locale)}</p>
      {n.is_demo && <Notice tone="warning" className="mt-6">{t.trust.demoNotice}</Notice>}
      <div className="mt-8 space-y-4 whitespace-pre-line leading-relaxed text-ink">{localized(n, "body", locale)}</div>
      <div className="mt-10 flex flex-wrap gap-4 border-t border-line pt-6 text-sm">
        {uni && <Link href={`/universities/${uni.slug}`} className="font-medium text-accent hover:underline">{localized(uni, "name", locale)} →</Link>}
        {n.source_url && (
          <a href={n.source_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-accent hover:underline">
            {t.news.officialNotice} <ExternalLink className="size-3.5" aria-hidden />
          </a>
        )}
      </div>
    </article>
  );
}
