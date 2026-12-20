import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

vi.mock("@/components/Preload/PreloadProvider", () => ({
  usePreload: () => ({ isPreloadFinished: true }),
}));

import { Portrait } from "./Portrait";

describe("Portrait", () => {
  it("reserves the real size of portrait.gif (993x1114) so the hero doesn't shift when it loads", () => {
    const html = renderToStaticMarkup(<Portrait />);
    expect(html).toContain('width="993"');
    expect(html).toContain('height="1114"');
  });
});
