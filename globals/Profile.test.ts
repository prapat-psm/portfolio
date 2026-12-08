import { describe, expect, it, vi } from "vitest";
import type { Field, GlobalAfterChangeHook } from "payload";
import { Profile } from "./Profile";
import { keepOnlyCurrentResume } from "./hooks/keepOnlyCurrentResume";

vi.mock("next/cache", () => ({ revalidateTag: vi.fn(), revalidatePath: vi.fn() }));

type HookArgs = Parameters<GlobalAfterChangeHook>[0];

/** Flattens unnamed tabs and rows so tests can look fields up by name. */
const allFields = (fields: Field[]): Field[] =>
  fields.flatMap((f) => {
    if (f.type === "tabs") return f.tabs.flatMap((t) => allFields(t.fields));
    if (f.type === "row") return allFields(f.fields);
    return [f];
  });

const field = (name: string) =>
  allFields(Profile.fields).find((f) => "name" in f && f.name === name);

const runHook = (doc: Record<string, unknown>) => {
  const del = vi.fn().mockResolvedValue({ docs: [], errors: [] });
  const req = { payload: { delete: del } };
  return { del, result: keepOnlyCurrentResume({ doc, req } as unknown as HookArgs) };
};

describe("Profile global", () => {
  it("uses the profile slug", () => {
    expect(Profile.slug).toBe("profile");
  });

  it("keeps one optional resume PDF from the resumes collection", () => {
    expect(field("file")).toMatchObject({ type: "upload", relationTo: "resumes" });
    expect(field("file")).not.toHaveProperty("hasMany", true);
    expect(field("file")).not.toHaveProperty("required", true);
  });

  it("has the hero fields", () => {
    expect(field("badge")).toMatchObject({ type: "text" });
    expect(field("openToWork")).toMatchObject({ type: "checkbox", defaultValue: true });
    expect(field("name")).toMatchObject({ type: "text" });
    expect(field("description")).toMatchObject({ type: "textarea" });
    expect(field("stack")).toMatchObject({ type: "array", maxRows: 8 });
    expect(field("stats")).toMatchObject({ type: "array", maxRows: 4 });
  });

  it("has the full stack showcase fields", () => {
    expect(field("availabilityNote")).toMatchObject({ type: "text" });
    expect(field("cta")).toMatchObject({ type: "group" });
    expect(field("featuredProject")).toMatchObject({ type: "relationship", relationTo: "projects" });
    expect(field("featuredProject")).not.toHaveProperty("hasMany", true);
    expect(field("socials")).toMatchObject({ type: "array", maxRows: 5 });
  });

  it("is readable by the public site", () => {
    expect(typeof Profile.access?.read).toBe("function");
  });

  it("runs resume cleanup and cache refresh after a save", () => {
    expect(Profile.hooks?.afterChange).toContain(keepOnlyCurrentResume);
    expect(Profile.hooks?.afterChange?.length).toBe(2);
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
