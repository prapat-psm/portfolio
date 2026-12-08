import { describe, expect, it } from "vitest";
import { Resumes } from "./Resumes";

describe("Resumes collection", () => {
  it("accepts only PDF uploads", () => {
    expect(Resumes.slug).toBe("resumes");
    expect(Resumes.upload).toMatchObject({ mimeTypes: ["application/pdf"] });
  });

  it("is hidden from the admin nav (managed through the Resume global)", () => {
    expect(Resumes.admin?.hidden).toBe(true);
  });

  it("blocks deleting the file the Resume global still uses", () => {
    expect(Resumes.hooks?.beforeDelete).toHaveLength(1);
  });

  it("refreshes the cached resume after a change", () => {
    expect(Resumes.hooks?.afterChange).toHaveLength(1);
    expect(Resumes.hooks?.afterDelete).toHaveLength(1);
  });
});
