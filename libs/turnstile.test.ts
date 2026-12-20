import { beforeEach, describe, expect, it, vi } from "vitest";
import { verifyTurnstile } from "./turnstile";

describe("verifyTurnstile", () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.stubEnv("TURNSTILE_SECRET_KEY", "secret");
    vi.stubGlobal("fetch", fetchMock);
    fetchMock.mockReset();
  });

  it("passes everything when no secret is set", async () => {
    vi.stubEnv("TURNSTILE_SECRET_KEY", "");
    expect(await verifyTurnstile(null)).toBe(true);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("gives up and fails closed when Cloudflare does not answer in time", async () => {
    fetchMock.mockImplementation(
      (_url: string, init: RequestInit) =>
        new Promise((_resolve, reject) => {
          init.signal?.addEventListener("abort", () => reject(init.signal?.reason));
        }),
    );
    vi.spyOn(console, "error").mockImplementation(() => {});

    expect(await verifyTurnstile("token", undefined, 20)).toBe(false);
    expect(fetchMock.mock.calls[0][1].signal).toBeInstanceOf(AbortSignal);
  });
});

describe("verifyTurnstile without a secret", () => {
  it("fails closed on the production deploy and logs why", async () => {
    vi.stubEnv("TURNSTILE_SECRET_KEY", "");
    vi.stubEnv("VERCEL_ENV", "production");
    const error = vi.spyOn(console, "error").mockImplementation(() => {});

    expect(await verifyTurnstile("token")).toBe(false);
    expect(error).toHaveBeenCalledWith(expect.stringMatching(/TURNSTILE_SECRET_KEY/));
  });

  it("stays optional on previews and local dev", async () => {
    vi.stubEnv("TURNSTILE_SECRET_KEY", "");
    vi.stubEnv("VERCEL_ENV", "preview");
    expect(await verifyTurnstile(null)).toBe(true);
  });
});
