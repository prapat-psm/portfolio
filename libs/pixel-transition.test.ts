import { describe, expect, it } from "vitest";
import { CellPhase, irisDelays, cellPhase, gridFor, shouldTransition } from "./pixel-transition";

const grid = { cols: 7, rows: 5 };
const click = { button: 0, metaKey: false, ctrlKey: false, shiftKey: false, altKey: false };

describe("gridFor", () => {
  it("covers the whole viewport", () => {
    expect(gridFor(1440, 900, 32)).toEqual({ cols: 45, rows: 29 });
  });
});

describe("irisDelays", () => {
  const center = 2 * 7 + 3;
  const corner = 0;

  it.each(["cover", "reveal"] as const)("%s gives every cell a delay in 0..1", (mode) => {
    const delays = irisDelays(grid, mode);
    expect(delays).toHaveLength(35);
    for (const d of delays) {
      expect(d).toBeGreaterThanOrEqual(0);
      expect(d).toBeLessThanOrEqual(1);
    }
  });

  it("iris in (cover) closes the circle from the corners to the center", () => {
    const delays = irisDelays(grid, "cover");
    expect(delays[corner]).toBe(0);
    expect(delays[center]).toBe(1);
  });

  it("iris out (reveal) opens the circle from the center to the corners", () => {
    const delays = irisDelays(grid, "reveal");
    expect(delays[center]).toBe(0);
    expect(delays[corner]).toBe(1);
  });

  it("is the same every time (no random pattern)", () => {
    expect(irisDelays(grid, "cover")).toEqual(irisDelays(grid, "cover"));
    expect(irisDelays(grid, "reveal")).toEqual(irisDelays(grid, "reveal"));
  });

  it("cells at the same distance from the center change together (a circle)", () => {
    const delays = irisDelays(grid, "cover");
    // Mirror cells around the center
    expect(delays[0]).toBeCloseTo(delays[34]);
    expect(delays[1 * 7 + 2]).toBeCloseTo(delays[3 * 7 + 4]);
  });

  it("works on a 1x1 grid", () => {
    expect([...irisDelays({ cols: 1, rows: 1 }, "reveal")]).toEqual([0]);
  });
});

describe("cellPhase", () => {
  it("cover goes empty → edge → filled", () => {
    expect(cellPhase(0.5, 0.2, "cover")).toBe(CellPhase.Empty);
    expect(cellPhase(0.5, 0.48, "cover")).toBe(CellPhase.Edge);
    expect(cellPhase(0.5, 1, "cover")).toBe(CellPhase.Filled);
  });

  it("reveal goes filled → edge → empty", () => {
    expect(cellPhase(0.5, 0.2, "reveal")).toBe(CellPhase.Filled);
    expect(cellPhase(0.5, 0.48, "reveal")).toBe(CellPhase.Edge);
    expect(cellPhase(0.5, 1, "reveal")).toBe(CellPhase.Empty);
  });

  it("every cell is done at progress 1, even the last one", () => {
    expect(cellPhase(1, 1, "cover")).toBe(CellPhase.Filled);
    expect(cellPhase(1, 1, "reveal")).toBe(CellPhase.Empty);
  });
});

describe("shouldTransition", () => {
  it("plays for a plain click to another page", () => {
    expect(shouldTransition("/projects", "/", click)).toBe(true);
  });

  it("skips the current page, new tabs, modifier keys and external links", () => {
    expect(shouldTransition("/projects", "/projects", click)).toBe(false);
    expect(shouldTransition("/projects#a", "/projects", click)).toBe(false);
    expect(shouldTransition("/projects", "/", { ...click, metaKey: true })).toBe(false);
    expect(shouldTransition("/projects", "/", click, "_blank")).toBe(false);
    expect(shouldTransition("https://x.com", "/", click)).toBe(false);
    expect(shouldTransition("//x.com", "/", click)).toBe(false);
  });
});
