import BlogCard from "@/components/BlogCard";
import { getPublishedArticles } from "@/lib/articles";
import { getDictionary, type SiteLocale } from "@/lib/i18n";

/**
 * Latest published articles for the home page.
 * Rendered inside <Suspense> so above-the-fold content streams immediately.
 */
export default async function LatestPosts({
  locale = "ar",
}: {
  locale?: SiteLocale;
}) {
  const dict = getDictionary(locale);
  const latest = await getPublishedArticles(locale, 3);

  if (latest.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-ink/20 bg-white/50 p-10 text-center text-sm text-ink-faint">
        {dict.blog.emptyPlaceholder}
      </p>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <BlogCard post={latest[0]} featured locale={locale} />
      {latest.slice(1).map((post) => (
        <BlogCard key={post.id} post={post} locale={locale} />
      ))}
    </div>
  );
}

/** Same footprint as the real cards, so nothing jumps when they stream in. */
export function LatestPostsSkeleton() {
  const block = "rounded-2xl border border-ink/10 bg-white/50";
  return (
    <div
      className="grid animate-pulse gap-6 motion-reduce:animate-none md:grid-cols-2 lg:grid-cols-3"
      aria-hidden="true"
    >
      <div
        className={`${block} h-[420px] lg:col-span-2 lg:row-span-2 lg:h-[560px]`}
      />
      <div className={`${block} h-[260px]`} />
      <div className={`${block} h-[260px]`} />
    </div>
  );
}
