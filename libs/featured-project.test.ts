import { describe, expect, it } from "vitest";
import { getFeaturedProject } from "./featured-project";

describe("getFeaturedProject", () => {
  it("is null when the relation is empty, an id only, or has no slug", () => {
    expect(getFeaturedProject(null)).toBeNull();
    expect(getFeaturedProject(undefined)).toBeNull();
    expect(getFeaturedProject(5)).toBeNull();
    expect(getFeaturedProject({ title: "x" })).toBeNull();
  });

  it("maps a populated project", () => {
    expect(
      getFeaturedProject({
        title: "Portfolio CMS",
        slug: "portfolio-cms",
        shortDescription: " Next.js + Payload ",
        layers: ["frontend", "backend"],
      }),
    ).toEqual({
      title: "Portfolio CMS",
      slug: "portfolio-cms",
      summary: "Next.js + Payload",
      layers: ["frontend", "backend"],
    });
  });

  it("drops unknown layers and empty summaries", () => {
    expect(getFeaturedProject({ title: "A", slug: "a", shortDescription: "", layers: ["frontend", "nope"] })).toEqual({
      title: "A",
      slug: "a",
      summary: null,
      layers: ["frontend"],
    });
  });
});
