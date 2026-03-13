import "./globals.css";
import type { ReactNode } from "react";
import Link from "next/link";
import { Providers } from "./providers";
import ThemeToggle from "../components/ThemeToggle";

export const metadata = {
  title: "BitBeats — Tech + Carnatic",
  description:
    "Portfolio + POSSE hub: publish on your own site, syndicate to Substack, Instagram, and Twitter/X."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-50">
        <Providers>
          <div className="max-w-5xl mx-auto px-4 py-6">
            <header className="mb-8 border-b border-slate-200 dark:border-slate-800 pb-4 flex flex-col gap-3 md:flex-row md:items-baseline md:justify-between">
              <div className="min-w-0">
                <Link href="/" className="inline-block">
                  <h1 className="text-2xl font-semibold tracking-tight">
                    BitBeats
                  </h1>
                </Link>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Tech portfolio + Carnatic music, powered by POSSE.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <nav className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
                  <Link className="text-slate-700 hover:text-slate-950 dark:text-slate-200 dark:hover:text-white" href="/">
                    Home
                  </Link>
                  <Link className="text-slate-700 hover:text-slate-950 dark:text-slate-200 dark:hover:text-white" href="/about">
                    About
                  </Link>
                  <Link className="text-slate-700 hover:text-slate-950 dark:text-slate-200 dark:hover:text-white" href="/music">
                    Music
                  </Link>
                  <Link className="text-slate-700 hover:text-slate-950 dark:text-slate-200 dark:hover:text-white" href="/writing">
                    Writing
                  </Link>
                  <Link className="text-slate-700 hover:text-slate-950 dark:text-slate-200 dark:hover:text-white" href="/studio">
                    Studio
                  </Link>
                  <Link className="text-slate-700 hover:text-slate-950 dark:text-slate-200 dark:hover:text-white" href="/contact">
                    Contact
                  </Link>
                </nav>
                <ThemeToggle />
              </div>
            </header>
            <main>{children}</main>
            <footer className="mt-10 border-t border-slate-200 dark:border-slate-800 pt-4 text-xs text-slate-500 dark:text-slate-400">
              <p>
                Built with Next.js. Canonical content lives here; syndication pushes
                copies to your socials.
              </p>
            </footer>
          </div>
        </Providers>
      </body>
    </html>
  );
}

