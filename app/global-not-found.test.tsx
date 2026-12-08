import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

vi.mock("./(app)/globals.css", () => ({}));
vi.mock("@/libs/fonts", () => ({ fontVariables: "font-vars" }));

const { default: GlobalNotFound, metadata } = await import("./global-not-found");

describe("global 404 page (URL matches no route)", () => {
  it("renders its own document with the site fonts and the 404 card", () => {
    const html = renderToStaticMarkup(<GlobalNotFound />);
    expect(html).toMatch(/^<html lang="en" class="font-vars /);
    expect(html).toContain("404");
    expect(html).toContain("Level not found");
    expect(html).toMatchSnapshot();
  });

  it("is kept out of search results", () => {
    expect(metadata.robots).toEqual({ index: false });
    expect(metadata.title).toMatch(/^404/);
  });
});
