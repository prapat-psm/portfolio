import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { LayerFilter } from "./LayerFilter";

describe("LayerFilter", () => {
  it("is a group of toggle buttons (no radio role without arrow-key support)", () => {
    const html = renderToStaticMarkup(
      <LayerFilter filters={["all", "frontend"]} value="frontend" onChange={() => {}} />,
    );
    expect(html).toContain('role="group"');
    expect(html).not.toContain('role="radio');
    expect(html).toMatch(/aria-pressed="true"[^>]*>Frontend/);
    expect(html).toMatch(/aria-pressed="false"[^>]*>All/);
    expect(html).toContain("focus-visible:outline");
  });
});
