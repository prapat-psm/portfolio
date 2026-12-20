"use client";

import { useEffect } from "react";
import { fontVariables } from "@/libs/fonts";
import { getStatusCopy } from "@/libs/http-status";

type GlobalErrorProps = {
  error: Error & { digest?: string };
  retry: () => void;
};

// next/font still works here: the font CSS is bundled with this file, so the variables resolve
const PIXEL_HEADING = "var(--font-press-start-2p), monospace";
const PIXEL_BODY = "var(--font-silkscreen), monospace";

const button = {
  fontFamily: PIXEL_BODY,
  fontSize: 14,
  fontWeight: 700,
  padding: "12px 20px",
  border: "4px solid #000000",
  boxShadow: "4px 4px 0 #000000",
  background: "#a3a6ff",
  color: "#000000",
  cursor: "pointer",
  textDecoration: "none",
} as const;

/**
 * Last-resort error page when the root layout itself fails (e.g. the CMS database is down).
 * It replaces the whole document and global CSS is not loaded, so keep styles inline.
 * Copy comes from libs/http-status so it matches the in-site 500 page.
 */
export default function GlobalError({ error, retry }: GlobalErrorProps) {
  const copy = getStatusCopy(500);

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en" className={fontVariables}>
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          padding: 16,
          boxSizing: "border-box",
          background: "#060e20",
          color: "#dee5ff",
          fontFamily: PIXEL_BODY,
        }}>
        {/* No root layout metadata here, so set the viewport or phones render at 980px */}
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{`${copy.status} - ${copy.title} | Prapat's Portfolio`}</title>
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
          <h1
            style={{
              fontFamily: PIXEL_HEADING,
              fontWeight: 400,
              margin: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 16,
            }}>
            <span style={{ fontSize: 36, color: "#c180ff" }}>{copy.status}</span>
            <span style={{ fontSize: 14, color: "#a3a6ff", textTransform: "uppercase" }}>{copy.title}</span>
          </h1>
          <p style={{ color: "#a3aac4", lineHeight: 1.5 }}>{copy.message}</p>
          {error.digest && <p style={{ fontSize: 12, color: "#a3aac4", fontFamily: "monospace" }}>Error ID: {error.digest}</p>}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "center", marginTop: 24 }}>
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
