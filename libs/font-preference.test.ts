// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  FONT_STORAGE_KEY,
  fontModeInitScript,
  parseFontMode,
  readFontMode,
  setFontMode,
  subscribeFontMode,
} from "./font-preference";

const root = () => document.documentElement;

afterEach(() => {
  delete root().dataset.font;
  localStorage.clear();
});

describe("parseFontMode", () => {
  it("accepts the known modes and falls back to readable", () => {
    expect(parseFontMode("pixel")).toBe("pixel");
    expect(parseFontMode("readable")).toBe("readable");
    expect(parseFontMode("comic-sans")).toBe("readable");
    expect(parseFontMode(null)).toBe("readable");
  });
});

describe("setFontMode / readFontMode", () => {
  it("marks <html> and remembers the choice", () => {
    setFontMode("pixel");
    expect(root().dataset.font).toBe("pixel");
    expect(readFontMode()).toBe("pixel");
    expect(localStorage.getItem(FONT_STORAGE_KEY)).toBe("pixel");
  });

  it("removes the mark for the default readable font", () => {
    setFontMode("pixel");
    setFontMode("readable");
    expect(root().dataset.font).toBeUndefined();
    expect(readFontMode()).toBe("readable");
    expect(localStorage.getItem(FONT_STORAGE_KEY)).toBe("readable");
  });

  it("still switches the font when storage is blocked", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    setFontMode("pixel");
    expect(readFontMode()).toBe("pixel");
  });
});

describe("subscribeFontMode", () => {
  it("notifies on change and stops after unsubscribe", async () => {
    const listener = vi.fn();
    const unsubscribe = subscribeFontMode(listener);
    setFontMode("pixel");
    await Promise.resolve();
    expect(listener).toHaveBeenCalledTimes(1);

    unsubscribe();
    setFontMode("readable");
    await Promise.resolve();
    expect(listener).toHaveBeenCalledTimes(1);
  });
});

describe("fontModeInitScript", () => {
  it("applies a saved pixel choice before React loads", () => {
    localStorage.setItem(FONT_STORAGE_KEY, "pixel");
    new Function(fontModeInitScript)();
    expect(root().dataset.font).toBe("pixel");
  });

  it("ignores unknown saved values", () => {
    localStorage.setItem(FONT_STORAGE_KEY, "<script>");
    new Function(fontModeInitScript)();
    expect(root().dataset.font).toBeUndefined();
  });
});
