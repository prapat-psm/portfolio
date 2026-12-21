const LOCAL_DEV = "http://localhost:3000";

/** `https://host` → origin, or null when the value is empty or not a URL. */
const toOrigin = (value: string | undefined): string | null => {
  const v = value?.trim();
  if (!v) return null;
  try {
    return new URL(v.includes("://") ? v : `https://${v}`).origin;
  } catch {
    return null;
  }
};

/**
 * Origins allowed to use the Payload login cookie (Payload `csrf` config).
 * A request from another Origin is treated as logged out, so a third-party page
 * can't act as the admin. Covers the site URL, this deploy's Vercel URLs, extra
 * domains in `CSRF_TRUSTED_ORIGINS` (comma separated) and local dev.
 *
 * Returns [] (Payload then checks nothing) in production when no public origin is
 * known, so a missing env var can't lock the admin out.
 */
export const getTrustedOrigins = (): string[] => {
  const known = [
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
    process.env.VERCEL_URL,
    process.env.VERCEL_BRANCH_URL,
    ...(process.env.CSRF_TRUSTED_ORIGINS ?? "").split(","),
  ]
    .map(toOrigin)
    .filter((o): o is string => o !== null);

  if (known.length === 0 && process.env.NODE_ENV === "production") {
    console.warn(
      "CSRF allowlist is off: no site origin found. Set NEXT_PUBLIC_SITE_URL or CSRF_TRUSTED_ORIGINS.",
    );
    return [];
  }
  return [...new Set([...known, LOCAL_DEV])];
};
