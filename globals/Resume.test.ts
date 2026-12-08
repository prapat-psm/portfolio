import { describe, expect, it, vi } from "vitest";
import type { GlobalAfterChangeHook } from "payload";
import { Resume } from "./Resume";
import { keepOnlyCurrentResume } from "./hooks/keepOnlyCurrentResume";

vi.mock("next/cache", () => ({ revalidateTag: vi.fn(), revalidatePath: vi.fn() }));

type HookArgs = Parameters<GlobalAfterChangeHook>[0];

const runHook = (doc: Record<string, unknown>) => {
  const del = vi.fn().mockResolvedValue({ docs: [], errors: [] });
  const req = { payload: { delete: del } };
  return { del, result: keepOnlyCurrentResume({ doc, req } as unknown as HookArgs) };
};

describe("Resume global", () => {
  it("holds exactly one PDF from the resumes collection", () => {
    expect(Resume.slug).toBe("resume");
    const file = Resume.fields.find((f) => "name" in f && f.name === "file");
    expect(file).toMatchObject({ type: "upload", relationTo: "resumes", required: true });
    expect(file).not.toHaveProperty("hasMany", true);
  });

  it("is readable by the public site", () => {
    expect(typeof Resume.access?.read).toBe("function");
  });

  it("runs cleanup and cache refresh after a save", () => {
    expect(Resume.hooks?.afterChange).toContain(keepOnlyCurrentResume);
    expect(Resume.hooks?.afterChange?.length).toBe(2);
  });
});

describe("keepOnlyCurrentResume", () => {
  it("deletes every other resume file (id given as number)", async () => {
    const { del, result } = runHook({ file: 5 });
    await expect(result).resolves.toEqual({ file: 5 });
    expect(del).toHaveBeenCalledWith(
      expect.objectContaining({ collection: "resumes", where: { id: { not_equals: 5 } } }),
    );
  });

  it("reads the id from a populated file", async () => {
    const { del } = runHook({ file: { id: 9, url: "/x.pdf" } });
    await Promise.resolve();
    expect(del).toHaveBeenCalledWith(expect.objectContaining({ where: { id: { not_equals: 9 } } }));
  });

  it("deletes nothing when no file is set", async () => {
    const { del, result } = runHook({ file: null });
    await result;
    expect(del).not.toHaveBeenCalled();
  });
});
