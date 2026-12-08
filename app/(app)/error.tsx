"use client";

import { useEffect } from "react";
import Link from "next/link";

type ErrorPageProps = {
  error: Error & { digest?: string };
  /** Re-fetches and re-renders the page (Next.js error boundary). */
  retry: () => void;
};

/** Shown in place of a page that failed to load or render. Header and footer stay. */
export default function ErrorPage({ error, retry }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="c-section flex-1 flex items-center justify-center">
      <div className="c-container flex justify-center">
        <div role="alert" className="pixel-card p-8 max-w-lg w-full flex flex-col items-center gap-6 text-center">
          <h1 className="font-press-start-2p text-2xl text-secondary uppercase">Game over</h1>
          <p className="text-on-surface-variant">
            This page failed to load. Press retry to try again.
          </p>
          {error.digest && (
            <p className="text-xs text-outline font-mono">Error ID: {error.digest}</p>
          )}
          <div className="flex flex-wrap justify-center gap-5">
            <button type="button" onClick={() => retry()} className="btn-pixel">
              Retry
            </button>
            <Link href="/" className="btn-pixel btn-pixel--outline">
              Home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
