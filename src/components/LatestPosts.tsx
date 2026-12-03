import { desc, eq } from "drizzle-orm";
import Link from "next/link";
import { db } from "@/db";
import { blogPosts, type BlogPost } from "@/db/schema";

const dateFmt = new Intl.DateTimeFormat("ar-u-nu-latn", {
  year: "numeric",
  month: "long",
  day: "numeric",
});

/**
 * Latest published articles for the home page, as a plain list of titles.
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
      <p className="border-y border-ink/15 py-8 text-sm text-ink-faint">
        جارٍ تجهيز المواد القانونية…
      </p>
    );
  }

  return (
    <ul>
      {latest.map((post) => (
        <li key={post.id} className="border-t border-ink/15 last:border-b">
          <Link href={`/blog/${post.slug}`} className="group block py-6">
            <p className="numeral flex flex-wrap items-center gap-x-3 text-xs text-ink-faint">
              <span>{post.category}</span>
              <time dateTime={new Date(post.publishedAt).toISOString()}>
                {dateFmt.format(new Date(post.publishedAt))}
              </time>
            </p>
            <h3 className="mt-2 text-xl font-bold leading-9 text-wine transition-colors group-hover:text-gold-deep">
              {post.title}
            </h3>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Roughly the same footprint as the real list, so little jumps when it streams in. */
export function LatestPostsSkeleton() {
  return (
    <div className="animate-pulse motion-reduce:animate-none" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="h-[116px] border-t border-ink/15 last:border-b"
        >
          <div className="mt-7 h-3 w-40 rounded bg-ink/10" />
          <div className="mt-4 h-5 w-4/5 rounded bg-ink/10" />
        </div>
      ))}
    </div>
  );
}
