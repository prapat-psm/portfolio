import { beforeEach, describe, expect, it, vi } from "vitest";
import { getTrustedOrigins } from "./trusted-origins";

describe("getTrustedOrigins", () => {
  // Don't let the shell's env change the result.
  beforeEach(() => vi.stubEnv("CSRF_TRUSTED_ORIGINS", ""));

  it("trusts the site URL, every Vercel URL of this deploy and localhost", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://prapat-psm-portfolio.vercel.app/");
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "prapat-psm-portfolio.vercel.app");
    vi.stubEnv("VERCEL_URL", "portfolio-abc123.vercel.app");
    vi.stubEnv("VERCEL_BRANCH_URL", "portfolio-git-main.vercel.app");

    expect(getTrustedOrigins()).toEqual([
      "https://prapat-psm-portfolio.vercel.app",
      "https://portfolio-abc123.vercel.app",
      "https://portfolio-git-main.vercel.app",
      "http://localhost:3000",
    ]);
  });

  it("falls back to localhost only when no URL is set", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "");
    vi.stubEnv("VERCEL_URL", "");
    vi.stubEnv("VERCEL_BRANCH_URL", "");
    expect(getTrustedOrigins()).toEqual(["http://localhost:3000"]);
  });

  it("ignores a site URL that is not a valid URL instead of crashing the config", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "not a url");
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "");
    vi.stubEnv("VERCEL_URL", "");
    vi.stubEnv("VERCEL_BRANCH_URL", "");
    expect(getTrustedOrigins()).toEqual(["http://localhost:3000"]);
  });

  it("adds extra origins from CSRF_TRUSTED_ORIGINS (comma separated)", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://prapat.dev");
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "");
    vi.stubEnv("VERCEL_URL", "");
    vi.stubEnv("VERCEL_BRANCH_URL", "");
    vi.stubEnv("CSRF_TRUSTED_ORIGINS", "https://prapat-psm-portfolio.vercel.app, https://www.prapat.dev");
    expect(getTrustedOrigins()).toEqual([
      "https://prapat.dev",
      "https://prapat-psm-portfolio.vercel.app",
      "https://www.prapat.dev",
      "http://localhost:3000",
    ]);
  });

  it("turns the allowlist off in production when no public origin is known, instead of locking the admin out", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "");
    vi.stubEnv("VERCEL_URL", "");
    vi.stubEnv("VERCEL_BRANCH_URL", "");
    vi.stubEnv("CSRF_TRUSTED_ORIGINS", "");
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    expect(getTrustedOrigins()).toEqual([]);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining("CSRF allowlist is off"));
  });
});
