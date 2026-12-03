import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { blogPosts, type BlogPost } from "@/db/schema";
import BlogCard from "@/components/BlogCard";

/**
 * Latest published articles for the home page.
 *
 * Rendered inside <Suspense>, so the page above it is sent to the browser
 * immediately instead of waiting for this database query. If the database is
 * unreachable the home page keeps working and shows a placeholder instead.
 */
export default async function LatestPosts() {
  let latest: BlogPost[] = [];
  try {
    latest = await db
      .select()
      .from(blogPosts)
      .where(eq(blogPosts.published, true))
      .orderBy(desc(blogPosts.publishedAt))
      .limit(3);
  } catch (error) {
    console.error("[home] could not load the latest posts:", error);
  }

  if (latest.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-ink/20 bg-white/50 p-10 text-center text-sm text-ink-faint">
        جارٍ تجهيز المواد القانونية…
      </p>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <BlogCard post={latest[0]} featured />
      {latest.slice(1).map((post) => (
        <BlogCard key={post.id} post={post} />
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
