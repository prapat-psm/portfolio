import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { DEFAULT_HERO, type HeroContent } from "@/libs/profile";

vi.mock("@/components/Preload/PreloadProvider", () => ({
  usePreload: () => ({ isPreloadFinished: true }),
}));

vi.mock("@/components/Button", () => ({
  Button: ({ children }: { children: React.ReactNode }) => <span>{children}</span>,
}));
vi.mock("@/components/PageTransition/TransitionLink", () => ({
  TransitionLink: ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a data-transition href={href}>{children}</a>
  ),
}));

import { Information } from "./Information";

const resume = { url: "/cv.pdf", filename: "cv.pdf", year: 2026 };
const render = (hero: HeroContent) => renderToStaticMarkup(<Information hero={hero} resume={resume} />);

describe("Information (home hero text)", () => {
  it("renders badge, name, description and tech chips from the profile", () => {
    const html = render({
      ...DEFAULT_HERO,
      badge: "Full stack developer",
      name: "Prapat",
      description: "Builds APIs and UIs.",
      stack: ["Node.js", "PostgreSQL"],
    });
    expect(html).toContain("Full stack developer");
    expect(html).toContain("Prapat");
    expect(html).toContain("Builds APIs and UIs.");
    expect(html).toContain("Node.js");
    expect(html).toContain("PostgreSQL");
  });

  it("shows the green dot only when open to work", () => {
    expect(render({ ...DEFAULT_HERO, openToWork: true })).toContain('data-open-to-work="true"');
    expect(render({ ...DEFAULT_HERO, openToWork: false })).not.toContain('data-open-to-work="true"');
  });

  it("renders stats only when there are some", () => {
    expect(render(DEFAULT_HERO)).not.toContain('data-testid="hero-stats"');
    const html = render({ ...DEFAULT_HERO, stats: [{ value: "10+", label: "Years" }] });
    expect(html).toContain('data-testid="hero-stats"');
    expect(html).toContain("10+");
    expect(html).toContain("Years");
  });

  it("shows the availability note only when set", () => {
    expect(render(DEFAULT_HERO)).not.toContain("Open to full stack roles");
    expect(render({ ...DEFAULT_HERO, availabilityNote: "Open to full stack roles" })).toContain(
      "Open to full stack roles",
    );
  });

  it("renders an external CTA in a new tab and an internal one with the page transition", () => {
    const external = render({ ...DEFAULT_HERO, cta: { label: "Book a call", href: "https://cal.com/x" } });
    expect(external).toContain("Book a call");
    expect(external).toContain('rel="noopener noreferrer"');
    const internal = render(DEFAULT_HERO);
    expect(internal).toContain('<a data-transition="true" href="/contact">Contact</a>');
  });

  it("renders social links with their platform label", () => {
    const html = render({ ...DEFAULT_HERO, socials: [{ platform: "github", url: "https://github.com/x" }] });
    expect(html).toContain('href="https://github.com/x"');
    expect(html).toContain("GitHub");
  });

  it("shows the featured project card only when one is set", () => {
    expect(render(DEFAULT_HERO)).not.toContain("Featured full stack project");
    const html = renderToStaticMarkup(
      <Information
        hero={DEFAULT_HERO}
        resume={resume}
        featured={{ title: "Portfolio CMS", slug: "portfolio-cms", summary: null, layers: [] }}
      />,
    );
    expect(html).toContain("Featured full stack project");
  });
});
