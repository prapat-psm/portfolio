import { describe, expect, it } from "vitest";
import { getResumeLink } from "./resume";

describe("getResumeLink", () => {
  it("returns the uploaded file url, filename and year", () => {
    expect(
      getResumeLink({
        file: { url: "/api/resumes/file/cv.pdf", filename: "cv.pdf", updatedAt: "2026-12-08T07:00:00.000Z" },
      }),
    ).toEqual({ url: "/api/resumes/file/cv.pdf", filename: "cv.pdf", year: 2026 });
  });

  it("returns null when nothing is uploaded", () => {
    expect(getResumeLink({ file: null })).toBeNull();
    expect(getResumeLink({})).toBeNull();
  });

  it("returns null when the file is only an id (not populated)", () => {
    expect(getResumeLink({ file: 3 })).toBeNull();
  });

  it("returns null when the file has no url", () => {
    expect(getResumeLink({ file: { url: null, filename: "cv.pdf", updatedAt: "2026-01-01" } })).toBeNull();
  });
});
