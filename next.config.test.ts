import { describe, expect, it, vi } from "vitest";

vi.mock("@payloadcms/next/withPayload", () => ({ withPayload: <T,>(c: T) => c }));

describe("next.config", () => {
  it("enables the global 404 page (the app has two root layouts: site and admin)", async () => {
    const { default: config } = await import("./next.config");
    expect(config.experimental?.globalNotFound).toBe(true);
  });

  it("caches optimized images for 31 days (Payload media URLs change when a file is replaced)", async () => {
    const { default: config } = await import("./next.config");
    expect(config.images?.minimumCacheTTL).toBe(2678400);
  });
});
