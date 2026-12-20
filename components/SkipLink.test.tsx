import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { MAIN_ID, SkipLink } from "./SkipLink";

describe("SkipLink", () => {
  it("jumps keyboard users past the header to the main content", () => {
    const html = renderToStaticMarkup(<SkipLink />);
    expect(html).toContain(`href="#${MAIN_ID}"`);
    expect(html).toContain("Skip to content");
  });

  it("is hidden until it gets keyboard focus", () => {
    const html = renderToStaticMarkup(<SkipLink />);
    expect(html).toMatch(/class="[^"]*\bsr-only\b[^"]*\bfocus:not-sr-only\b/);
  });
});
