"use client";

import { useEffect } from "react";

type GlobalErrorProps = {
  error: Error & { digest?: string };
  retry: () => void;
};

const button = {
  fontFamily: "monospace",
  fontSize: 14,
  padding: "12px 20px",
  border: "4px solid #000000",
  boxShadow: "4px 4px 0 #000000",
  background: "#a3a6ff",
  color: "#000000",
  cursor: "pointer",
  textDecoration: "none",
} as const;

/**
 * Last-resort error page when the root layout itself fails. It replaces the whole
 * document, so global CSS and fonts are not loaded: keep styles inline.
 */
export default function GlobalError({ error, retry }: GlobalErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          background: "#060e20",
          color: "#dee5ff",
          fontFamily: "monospace",
          imageRendering: "pixelated",
        }}>
        <title>Error | Prapat&apos;s Portfolio</title>
        <div
          role="alert"
          style={{
            border: "4px solid #6063ee",
            boxShadow: "6px 6px 0 #000000",
            background: "#0f1930",
            padding: 32,
            textAlign: "center",
            maxWidth: 420,
          }}>
          <h1 style={{ color: "#c180ff", textTransform: "uppercase", marginTop: 0 }}>Game over</h1>
          <p>The site failed to load. Press retry to try again.</p>
          {error.digest && <p style={{ fontSize: 12, color: "#a3aac4" }}>Error ID: {error.digest}</p>}
          <div style={{ display: "flex", gap: 16, justifyContent: "center", marginTop: 24 }}>
            <button type="button" onClick={() => retry()} style={button}>
              Retry
            </button>
            {/* The root layout is broken, so do a full page load rather than client navigation */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/" style={{ ...button, background: "#8ce7ff" }}>
              Home
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
