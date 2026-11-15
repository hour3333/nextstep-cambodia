import type { Metadata } from "next";
import Link from "next/link";
import { getI18n } from "@/lib/i18n/server";
import { getDataset } from "@/lib/data/repository";
import type { NewsCategory } from "@/lib/data/types";
import { cn, formatDate, localized } from "@/lib/utils";
import { PageHeader, EmptyState } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.news.title, description: t.news.subtitle };
}

const CATS: NewsCategory[] = ["admission", "scholarship", "university", "guide"];

export default async function NewsPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const [{ t, locale }, ds, sp] = await Promise.all([getI18n(), getDataset(), searchParams]);
  const cat = CATS.includes(sp.category as NewsCategory) ? (sp.category as NewsCategory) : null;
  const items = ds.news.filter((n) => !cat || n.category === cat).sort((a, b) => b.published_at.localeCompare(a.published_at));
  return (
    <>
      <PageHeader title={t.news.title} subtitle={t.news.subtitle} />
      <div className="container-page py-10">
        <nav aria-label={t.common.filters} className="mb-8 flex flex-wrap gap-2">
          {[null, ...CATS].map((c) => (
            <Link
              key={c ?? "all"}
              href={c ? `/news?category=${c}` : "/news"}
              aria-current={cat === c ? "page" : undefined}
              className={cn("rounded-full border px-3 py-1.5 text-sm", cat === c ? "border-accent bg-accent-soft text-accent" : "border-line text-ink-muted hover:text-ink")}
            >
              {c ? t.news.categories[c] : t.news.categories.all}
            </Link>
          ))}
        </nav>
        {items.length === 0 ? (
          <EmptyState title={t.common.noResults} />
        ) : (
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((n) => (
              <li key={n.id} className="card flex flex-col p-6">
                <div className="flex flex-wrap items-center gap-1.5 text-xs text-ink-subtle">
                  <Badge tone="accent">{t.news.categories[n.category]}</Badge>
                  {n.is_demo && <Badge tone="warning">{t.trust.demo}</Badge>}
                  <time dateTime={n.published_at}>{formatDate(n.published_at, locale)}</time>
                </div>
                <h2 className="mt-3 text-lg font-semibold leading-snug"><Link href={`/news/${n.slug}`} className="hover:text-accent">{localized(n, "title", locale)}</Link></h2>
                <p className="mt-2 text-sm text-ink-muted">{localized(n, "summary", locale)}</p>
                <Link href={`/news/${n.slug}`} className="mt-auto pt-4 text-sm font-medium text-accent hover:underline">{t.news.readMore} →</Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
