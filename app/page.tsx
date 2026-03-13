import Link from "next/link";
import { LINKS } from "../lib/site";

export default function HomePage() {
  return (
    <div className="space-y-10">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/40">
        <p className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Portfolio + POSSE hub
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight">
          Tech craft, Carnatic heart.
        </h2>
        <p className="mt-3 text-slate-700 dark:text-slate-300 max-w-2xl">
          This site is my canonical home on the web. I publish here first, then
          syndicate copies to Substack, Instagram (music videos), and Twitter/X.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            className="inline-flex items-center rounded-md bg-fuchsia-600 px-4 py-2 text-sm font-medium text-white hover:bg-fuchsia-500"
            href="/writing"
          >
            Read my writing
          </Link>
          <Link
            className="inline-flex items-center rounded-md border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-900"
            href="/music"
          >
            Explore my music
          </Link>
          <Link
            className="inline-flex items-center rounded-md border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-900"
            href="/studio"
          >
            Open Studio (publish)
          </Link>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/40">
          <h3 className="text-lg font-semibold">Writing</h3>
          <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
            Long-form tech + notes, curated via Substack.
          </p>
          <div className="mt-4 flex flex-wrap gap-3 text-sm">
            <a
              className="text-fuchsia-300 hover:text-fuchsia-200"
              href={LINKS.substack}
              target="_blank"
              rel="noreferrer"
            >
              Substack
            </a>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/40">
          <h3 className="text-lg font-semibold">Music</h3>
          <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
            Carnatic performance clips, raga/tala notes, and behind-the-scenes
            practice logs.
          </p>
          <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
            Tip: link your Instagram video posts back to your canonical page
            here for true POSSE.
          </p>
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/40">
        <h3 className="text-lg font-semibold">POSSE workflow</h3>
        <div className="mt-2 grid gap-2 text-sm text-slate-700 dark:text-slate-300">
          <p>1) Publish canonical content on this site.</p>
          <p>2) Push a copy to Substack (newsletter post).</p>
          <p>3) Push a music video to Instagram with a link back here.</p>
          <p>4) Push a short thought to Twitter/X (title + link).</p>
        </div>
      </section>
    </div>
  );
}

