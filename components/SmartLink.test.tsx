import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

vi.mock("@/components/PageTransition/TransitionLink", () => ({
  TransitionLink: ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a data-transition href={href}>{children}</a>
  ),
}));

import { SmartLink } from "./SmartLink";

const html = (href: string) => renderToStaticMarkup(<SmartLink href={href}>x</SmartLink>);

describe("SmartLink", () => {
  it("uses the page transition for internal paths", () => {
    expect(html("/contact")).toContain("data-transition");
  });

  it("opens external links in a new tab", () => {
    expect(html("https://x.dev")).toContain('target="_blank"');
    expect(html("https://x.dev")).toContain('rel="noopener noreferrer"');
  });

  it("keeps mailto in the same tab", () => {
    expect(html("mailto:a@b.co")).not.toContain("target=");
  });
});
