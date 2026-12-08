import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const css = readFileSync(fileURLToPath(new URL("./globals.css", import.meta.url)), "utf8");

/** Body of the first CSS rule whose selector list matches `selector` exactly. */
const ruleBody = (selector: string) => {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return css.match(new RegExp(`(?:^|\\n)\\s*${escaped}\\s*\\{([^}]*)\\}`))?.[1] ?? "";
};

describe("typography tokens", () => {
  it("defines a body font token with a system fallback", () => {
    expect(css).toMatch(/--font-body:\s*var\(--font-body\),[^;]*sans-serif;/);
  });

  it("sets readable text as the default for the page", () => {
    expect(ruleBody("body")).toContain("font-body");
    expect(ruleBody("body")).not.toContain("font-silkscreen");
  });

  it("keeps headings, labels and tags in the pixel font", () => {
    expect(ruleBody("h1,\n  h2,\n  h3,\n  h4,\n  h5,\n  h6,\n  label")).toContain("font-silkscreen");
    expect(ruleBody(".pixel-tag")).toContain("font-silkscreen");
  });

  it("drops the unused Pixelify Sans token", () => {
    expect(css).not.toContain("pixelify");
  });
});

describe("font toggle", () => {
  it("switches body text to the pixel font when <html data-font='pixel'>", () => {
    expect(ruleBody('html[data-font="pixel"] body')).toContain("font-silkscreen");
  });
});
