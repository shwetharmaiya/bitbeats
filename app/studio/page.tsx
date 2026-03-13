"use client";

import { FormEvent, useState } from "react";

type PlatformOptions = {
  substack: {
    enabled: boolean;
    titleOverride: string;
  };
  instagram: {
    enabled: boolean;
    caption: string;
    videoUrl: string;
  };
  twitter: {
    enabled: boolean;
    text: string;
  };
};

type SyndicationStatus = {
  substack?: string;
  instagram?: string;
  twitter?: string;
};

export default function StudioPage() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [type, setType] = useState<"tech" | "carnatic" | "mixed">("mixed");
  const [platformOptions, setPlatformOptions] = useState<PlatformOptions>({
    substack: { enabled: true, titleOverride: "" },
    instagram: { enabled: false, caption: "", videoUrl: "" },
    twitter: { enabled: true, text: "" }
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [status, setStatus] = useState<SyndicationStatus>({});

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage(null);
    setStatus({});

    const payload = {
      title,
      body,
      type,
      platformOptions
    };

    try {
      const res = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!res.ok) throw new Error("Failed to publish");

      const data = await res.json();
      setMessage("Published on your hub and queued for syndication.");
      setStatus(data.syndicationStatus ?? {});
    } catch (err) {
      setMessage("Something went wrong while publishing.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-2">
        <h2 className="text-xl font-semibold">Studio</h2>
        <p className="text-sm text-slate-700 dark:text-slate-300 max-w-2xl">
          Compose here first (canonical). Then syndicate out to Substack,
          Instagram, and Twitter/X.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,1.3fr)]">
        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-slate-200 bg-white p-4 space-y-4 dark:border-slate-800 dark:bg-slate-900/60"
        >
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              Title
            </label>
            <input
              className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-fuchsia-500/70 dark:border-slate-700 dark:bg-slate-900"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="e.g. Kalyani riffs & event-driven systems"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              Post type
            </label>
            <select
              className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-fuchsia-500/70 dark:border-slate-700 dark:bg-slate-900"
              value={type}
              onChange={e =>
                setType(e.target.value as "tech" | "carnatic" | "mixed")
              }
            >
              <option value="tech">Tech</option>
              <option value="carnatic">Carnatic</option>
              <option value="mixed">Tech + Carnatic</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              Body (Markdown)
            </label>
            <textarea
              className="w-full min-h-[220px] rounded-md border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-fuchsia-500/70 dark:border-slate-700 dark:bg-slate-900"
              value={body}
              onChange={e => setBody(e.target.value)}
              placeholder="Write the canonical post here."
            />
          </div>

          <div className="flex items-center justify-between gap-3">
            <button
              type="submit"
              className="inline-flex items-center rounded-md bg-fuchsia-600 px-4 py-2 text-sm font-medium text-white hover:bg-fuchsia-500 disabled:opacity-60"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Publishing…" : "Publish + Syndicate"}
            </button>
            {message && <p className="text-xs text-slate-700 dark:text-slate-300">{message}</p>}
          </div>
        </form>

        <aside className="space-y-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3 dark:border-slate-800 dark:bg-slate-900/60">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Syndicate to
            </h3>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 space-y-2 dark:border-slate-800 dark:bg-slate-900/80">
              <div className="flex items-center justify-between gap-2">
                <label className="flex items-center gap-2 text-sm font-medium">
                  <input
                    type="checkbox"
                    checked={platformOptions.substack.enabled}
                    onChange={e =>
                      setPlatformOptions(prev => ({
                        ...prev,
                        substack: {
                          ...prev.substack,
                          enabled: e.target.checked
                        }
                      }))
                    }
                  />
                  <span>Substack</span>
                </label>
                <span className="text-xs text-emerald-400">
                  {status.substack ?? "Email bridge (stub)"}
                </span>
              </div>
              <input
                className="w-full rounded-md border border-slate-200 bg-white px-2 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-fuchsia-500/70 dark:border-slate-700 dark:bg-slate-950"
                placeholder="Optional: Substack title override"
                value={platformOptions.substack.titleOverride}
                onChange={e =>
                  setPlatformOptions(prev => ({
                    ...prev,
                    substack: {
                      ...prev.substack,
                      titleOverride: e.target.value
                    }
                  }))
                }
              />
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 space-y-2 dark:border-slate-800 dark:bg-slate-900/80">
              <div className="flex items-center justify-between gap-2">
                <label className="flex items-center gap-2 text-sm font-medium">
                  <input
                    type="checkbox"
                    checked={platformOptions.instagram.enabled}
                    onChange={e =>
                      setPlatformOptions(prev => ({
                        ...prev,
                        instagram: {
                          ...prev.instagram,
                          enabled: e.target.checked
                        }
                      }))
                    }
                  />
                  <span>Instagram (music video)</span>
                </label>
                <span className="text-xs text-emerald-400">
                  {status.instagram ?? "Graph API (stub)"}
                </span>
              </div>
              <input
                className="w-full rounded-md border border-slate-200 bg-white px-2 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-fuchsia-500/70 dark:border-slate-700 dark:bg-slate-950"
                placeholder="Public video URL to post"
                value={platformOptions.instagram.videoUrl}
                onChange={e =>
                  setPlatformOptions(prev => ({
                    ...prev,
                    instagram: {
                      ...prev.instagram,
                      videoUrl: e.target.value
                    }
                  }))
                }
              />
              <textarea
                className="w-full rounded-md border border-slate-200 bg-white px-2 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-fuchsia-500/70 dark:border-slate-700 dark:bg-slate-950"
                rows={2}
                placeholder="Caption"
                value={platformOptions.instagram.caption}
                onChange={e =>
                  setPlatformOptions(prev => ({
                    ...prev,
                    instagram: {
                      ...prev.instagram,
                      caption: e.target.value
                    }
                  }))
                }
              />
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 space-y-2 dark:border-slate-800 dark:bg-slate-900/80">
              <div className="flex items-center justify-between gap-2">
                <label className="flex items-center gap-2 text-sm font-medium">
                  <input
                    type="checkbox"
                    checked={platformOptions.twitter.enabled}
                    onChange={e =>
                      setPlatformOptions(prev => ({
                        ...prev,
                        twitter: {
                          ...prev.twitter,
                          enabled: e.target.checked
                        }
                      }))
                    }
                  />
                  <span>Twitter / X</span>
                </label>
                <span className="text-xs text-emerald-400">
                  {status.twitter ?? "X API (stub)"}
                </span>
              </div>
              <textarea
                className="w-full rounded-md border border-slate-200 bg-white px-2 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-fuchsia-500/70 dark:border-slate-700 dark:bg-slate-950"
                rows={2}
                placeholder="Optional tweet text"
                value={platformOptions.twitter.text}
                onChange={e =>
                  setPlatformOptions(prev => ({
                    ...prev,
                    twitter: {
                      ...prev.twitter,
                      text: e.target.value
                    }
                  }))
                }
              />
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}

