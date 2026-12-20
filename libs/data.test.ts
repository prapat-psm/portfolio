import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("next/cache", () => ({ unstable_cache: <T,>(fn: T) => fn }));
vi.mock("@payload-config", () => ({ default: {} }));
const find = vi.fn();
vi.mock("payload", () => ({ getPayload: async () => ({ find }) }));

import { getStacks } from "./data";

describe("getStacks", () => {
  it("returns the stacks docs", async () => {
    find.mockResolvedValueOnce({ docs: [{ id: 1 }] });
    await expect(getStacks()).resolves.toEqual([{ id: 1 }]);
  });

  it("returns [] instead of throwing when the database can't be read", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    find.mockRejectedValueOnce(new Error("column does not exist"));
    await expect(getStacks()).resolves.toEqual([]);
  });
});
