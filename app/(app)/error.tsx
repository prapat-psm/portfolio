"use client";

import { useEffect } from "react";
import Link from "next/link";
import { StatusCard } from "@/components/StatusCard";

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
        <StatusCard
          status={500}
          role="alert"
          actions={
            <>
              <button type="button" onClick={() => retry()} className="btn-pixel">
                Retry
              </button>
              <Link href="/" className="btn-pixel btn-pixel--outline">
                Home
              </Link>
            </>
          }>
          {error.digest && <p className="text-xs text-on-surface-variant font-mono">Error ID: {error.digest}</p>}
        </StatusCard>
      </div>
    </section>
  );
}
