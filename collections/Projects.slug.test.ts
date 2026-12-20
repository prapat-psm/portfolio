import { describe, expect, it, vi } from "vitest";
import type { FieldHookArgs } from "payload";
import { formatSlug } from "./Projects";

vi.mock("next/cache", () => ({ revalidateTag: vi.fn(), revalidatePath: vi.fn() }));

const run = (args: Partial<FieldHookArgs>) => formatSlug(args as FieldHookArgs);

describe("Projects slug", () => {
  it("formats a typed slug", () => {
    expect(run({ value: "My  Cool Project!", operation: "update" })).toBe("my-cool-project");
  });

  it("builds the slug from the title when the slug is left empty", () => {
    expect(run({ value: "", operation: "create", data: { title: "Pixel Portfolio" } })).toBe("pixel-portfolio");
    expect(run({ value: undefined, operation: "create", data: { title: "Pixel Portfolio" } })).toBe("pixel-portfolio");
  });

  it("collapses and trims hyphens", () => {
    expect(run({ value: " -Next.js / Payload- ", operation: "update" })).toBe("nextjs-payload");
  });

  it("leaves the value empty when the title has no latin characters, so `required` asks for a slug", () => {
    expect(run({ value: "", operation: "create", data: { title: "โปรเจค" } })).toBe("");
  });

  it("keeps the saved slug when an update doesn't send one (REST PATCH)", () => {
    expect(
      run({ value: undefined, operation: "update", data: { title: "New Title" }, originalDoc: { slug: "my-custom" } }),
    ).toBe("my-custom");
  });
});
