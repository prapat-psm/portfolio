import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

vi.mock("@/components/PageTransition/TransitionLink", () => ({
  TransitionLink: ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  ),
}));

import { FeaturedProject } from "./FeaturedProject";

describe("FeaturedProject", () => {
  it("links to the project dialog and shows its layers", () => {
    const html = renderToStaticMarkup(
      <FeaturedProject
        project={{ title: "Portfolio CMS", slug: "portfolio-cms", summary: "End to end.", layers: ["frontend", "database"] }}
      />,
    );
    expect(html).toContain("Featured full stack project");
    expect(html).toContain("Portfolio CMS");
    expect(html).toContain("End to end.");
    expect(html).toContain('href="/projects?open=portfolio-cms"');
    expect(html).toContain("Database");
  });
});
