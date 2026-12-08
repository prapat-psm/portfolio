import { describe, expect, it } from "vitest";
import { availableFilters, filterProjects, isFullStack } from "./project-layers";

const fe = { id: 1, layers: ["frontend"] as const };
const fs = { id: 2, layers: ["frontend", "backend"] as const };
const db = { id: 3, layers: ["frontend", "database"] as const };
const none = { id: 4, layers: null };

describe("isFullStack", () => {
  it("needs frontend plus backend or database", () => {
    expect(isFullStack(["frontend", "backend"])).toBe(true);
    expect(isFullStack(["frontend", "database"])).toBe(true);
    expect(isFullStack(["frontend"])).toBe(false);
    expect(isFullStack(["backend", "database"])).toBe(false);
    expect(isFullStack(null)).toBe(false);
  });
});

describe("filterProjects", () => {
  const list = [fe, fs, db, none];

  it("keeps everything for all", () => {
    expect(filterProjects(list, "all")).toEqual(list);
  });

  it("keeps only full stack projects", () => {
    expect(filterProjects(list, "fullstack").map((p) => p.id)).toEqual([2, 3]);
  });

  it("filters by one layer, projects without layers only show under all", () => {
    expect(filterProjects(list, "frontend").map((p) => p.id)).toEqual([1, 2, 3]);
    expect(filterProjects(list, "backend").map((p) => p.id)).toEqual([2]);
  });
});

describe("availableFilters", () => {
  it("lists only filters that match something, all and fullstack first", () => {
    expect(availableFilters([fe, fs, none])).toEqual(["all", "fullstack", "frontend", "backend"]);
  });

  it("is just all when no project has layers", () => {
    expect(availableFilters([none])).toEqual(["all"]);
  });
});
