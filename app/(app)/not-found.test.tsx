import { describe, expect, it } from "vitest";
import { metadata } from "./not-found";

describe("site 404 page (a page called notFound())", () => {
  it("sets a 404 tab title instead of the home page title", () => {
    expect(metadata.title).toMatch(/^404/);
  });
});
