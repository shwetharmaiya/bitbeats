import Parser from "rss-parser";
import { LINKS } from "../../lib/site";
import Link from "next/link";
import { listPosts } from "../../lib/postsStore";
import type { Post } from "../../lib/types";

type FeedItem = {
  title?: string;
  link?: string;
  isoDate?: string;
  pubDate?: string;
  contentSnippet?: string;
};

async function fetchFeed(url: string): Promise<FeedItem[]> {
  const parser: Parser = new Parser();
  const feed = await parser.parseURL(url);
  return (feed.items ?? []).slice(0, 8) as FeedItem[];
}

function fmtDate(iso?: string) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

export default async function WritingPage() {
  const substackRss =
    process.env.SUBSTACK_RSS_URL || "https://shwetharmaiya.substack.com/feed";

  const localPosts: Post[] = listPosts();

  let ssItems: FeedItem[] = [];
  let ssError: string | null = null;

  try {
    ssItems = await fetchFeed(substackRss);
  } catch {
    ssError = "Could not load Substack feed (RSS fetch blocked or unavailable).";
  }

  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/40">
        <h2 className="text-2xl font-semibold tracking-tight">Writing</h2>
        <p className="mt-3 text-slate-700 dark:text-slate-300 max-w-2xl">
          My writing lives across platforms, but this site is the canonical hub.
          New posts should be composed in <a className="text-fuchsia-300 hover:text-fuchsia-200" href="/studio">Studio</a> and syndicated out.
        </p>
        <div className="mt-4 flex flex-wrap gap-3 text-sm">
          <a className="text-fuchsia-300 hover:text-fuchsia-200" href={LINKS.substack} target="_blank" rel="noreferrer">
            Substack
          </a>
        </div>
      </section>

      <section className="grid gap-6">
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/40">
          <h3 className="text-lg font-semibold">Published on BitBeats</h3>
          <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
            Canonical posts published from Studio.
          </p>
          {localPosts.length === 0 ? (
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
              No posts yet. Create one in{" "}
              <Link className="text-fuchsia-300 hover:text-fuchsia-200" href="/studio">
                Studio
              </Link>
              .
            </p>
          ) : (
            <ul className="mt-4 space-y-3 text-sm">
              {localPosts.slice(0, 10).map(p => (
                <li
                  key={p.id}
                  className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/40"
                >
                  <Link
                    className="text-slate-900 hover:text-black dark:text-slate-100 dark:hover:text-white"
                    href={`/post/${p.id}`}
                  >
                    {p.title}
                  </Link>
                  <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {fmtDate(p.createdAt)} • {p.type}
                  </div>
                  {p.syndicationStatus?.substack && (
                    <div className="mt-2 text-xs text-emerald-600 dark:text-emerald-400">
                      Substack: {p.syndicationStatus.substack}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/40">
          <h3 className="text-lg font-semibold">Latest from Substack</h3>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">RSS: {substackRss}</p>
          {ssError ? (
            <p className="mt-3 text-sm text-slate-700 dark:text-slate-300">{ssError}</p>
          ) : (
            <ul className="mt-4 space-y-3 text-sm">
              {ssItems.map((it, idx) => (
                <li key={idx} className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/40">
                  <a className="text-slate-900 hover:text-black dark:text-slate-100 dark:hover:text-white" href={it.link} target="_blank" rel="noreferrer">
                    {it.title ?? "Untitled"}
                  </a>
                  <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {fmtDate(it.isoDate || it.pubDate)}
                  </div>
                  {it.contentSnippet && (
                    <p className="mt-2 text-xs text-slate-700 dark:text-slate-300 line-clamp-3">
                      {it.contentSnippet}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}

