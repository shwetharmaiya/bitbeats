import { LINKS } from "../../lib/site";

export default function AboutPage() {
  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/40">
        <h2 className="text-2xl font-semibold tracking-tight">About</h2>
        <p className="mt-3 text-slate-700 dark:text-slate-300 max-w-2xl">
          I build software and I’m deeply into Carnatic music. BitBeats is my
          canonical portfolio and publishing home: tech experiments, music notes,
          and performance clips — with a POSSE workflow that mirrors content to
          the platforms people already use.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/40">
          <h3 className="text-lg font-semibold">Online</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a
                className="text-fuchsia-300 hover:text-fuchsia-200"
                href={LINKS.substack}
                target="_blank"
                rel="noreferrer"
              >
                Substack: shwetharmaiya
              </a>
            </li>
          </ul>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/40">
          <h3 className="text-lg font-semibold">What you’ll find here</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-300">
            <li>Tech posts, project notes, and experiments.</li>
            <li>Carnatic: raga/tala notes, practice logs, performances.</li>
            <li>Studio: compose once, syndicate to Substack/Instagram/X.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}

