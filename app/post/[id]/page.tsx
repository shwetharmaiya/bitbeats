import Link from "next/link";
import { findPostById } from "../../../lib/postsStore";
import type { Post } from "../../../lib/types";

async function getPost(id: string): Promise<Post | null> {
  const num = Number(id);
  if (!Number.isFinite(num)) return null;
  return findPostById(num);
}

export default async function PostPage({ params }: { params: { id: string } }) {
  const post = await getPost(params.id);

  if (!post) {
    return (
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Post not found</h2>
        <Link className="text-fuchsia-300 hover:text-fuchsia-200" href="/writing">
          Back to Writing
        </Link>
      </div>
    );
  }

  return (
    <article className="space-y-4">
      <header className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/40">
        <p className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {post.type}
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight">
          {post.title}
        </h2>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
          Canonical URL:{" "}
          <span className="text-slate-800 dark:text-slate-200">{post.canonicalUrl}</span>
        </p>
      </header>

      <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/40">
        <div className="prose max-w-none dark:prose-invert">
          <pre className="whitespace-pre-wrap text-sm text-slate-800 dark:text-slate-200">
            {post.body}
          </pre>
        </div>
      </section>
    </article>
  );
}

