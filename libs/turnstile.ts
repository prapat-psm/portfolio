const VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

/** Field name the Turnstile widget adds to the surrounding <form>. */
export const TURNSTILE_FIELD = "cf-turnstile-response";

/** Don't let a slow Cloudflare response hang the contact form. */
export const TURNSTILE_TIMEOUT_MS = 5000;

/**
 * Verifies a Cloudflare Turnstile token on the server.
 * Without TURNSTILE_SECRET_KEY: every request fails on the production deploy,
 * and passes on previews and local dev.
 */
export async function verifyTurnstile(
  token: FormDataEntryValue | null,
  ip?: string,
  timeoutMs: number = TURNSTILE_TIMEOUT_MS,
): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    // Required on the production deploy: refuse sends rather than run with no
    // bot check. Previews and local dev stay optional. The site only deploys
    // to Vercel, so VERCEL_ENV (not NODE_ENV) marks the live site.
    if (process.env.VERCEL_ENV === "production") {
      console.error("TURNSTILE_SECRET_KEY is not set: contact form refuses sends");
      return false;
    }
    return true;
  }
  if (typeof token !== "string" || !token) return false;

  const body = new URLSearchParams({ secret, response: token });
  if (ip && ip !== "unknown") body.set("remoteip", ip);

  try {
    const res = await fetch(VERIFY_URL, {
      method: "POST",
      body,
      signal: AbortSignal.timeout(timeoutMs),
    });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch (err) {
    console.error("Turnstile verification failed:", err);
    return false;
  }
}
