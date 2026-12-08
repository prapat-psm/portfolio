import { describe, expect, it, vi } from "vitest";

vi.mock("@payloadcms/next/withPayload", () => ({ withPayload: <T,>(c: T) => c }));

describe("next.config", () => {
  it("enables the global 404 page (the app has two root layouts: site and admin)", async () => {
    const { default: config } = await import("./next.config");
    expect(config.experimental?.globalNotFound).toBe(true);
  });
});
