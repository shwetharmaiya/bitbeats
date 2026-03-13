export default function MusicPage() {
  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/40">
        <h2 className="text-2xl font-semibold tracking-tight">Music</h2>
        <p className="mt-3 text-slate-700 dark:text-slate-300 max-w-2xl">
          Carnatic-focused space for performance clips, raga explorations, and
          practice notes. (Your Instagram publishing is handled from the Studio
          page as part of POSSE.)
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/40">
          <h3 className="text-lg font-semibold">Featured piece</h3>
          <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
            Add a featured video here (YouTube/Instagram embed) once you decide
            the canonical hosting strategy.
          </p>
          <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
            Placeholder: embed player
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/40">
          <h3 className="text-lg font-semibold">Notes</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-300">
            <li>Raga: mood, arohana/avarohana, signature phrases.</li>
            <li>Tala: structure, nadai experiments, korvai ideas.</li>
            <li>What I’m practicing this week.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}

