import { describe, expect, it, vi } from "vitest";
import { Media } from "./Media";

vi.mock("next/cache", () => ({ revalidateTag: vi.fn(), revalidatePath: vi.fn() }));

describe("Media collection", () => {
  it("lets the CDN and image optimizer cache files instead of max-age=0", () => {
    const upload = Media.upload as { modifyResponseHeaders?: (a: { headers: Headers }) => Headers | void };
    const headers = new Headers({ "Cache-Control": "public, max-age=0, must-revalidate" });
    const out = upload.modifyResponseHeaders?.({ headers }) ?? headers;
    expect(out.get("Cache-Control")).toBe(
      "public, max-age=86400, s-maxage=2592000, stale-while-revalidate=86400",
    );
  });
});
