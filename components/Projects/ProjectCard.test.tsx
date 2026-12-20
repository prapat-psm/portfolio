import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import type { Project } from "@/payload-types";

vi.mock("next/image", () => ({
  default: (props: { loading?: string; fetchPriority?: string }) => (
    <i data-loading={props.loading} data-priority={props.fetchPriority} />
  ),
}));

import { ProjectCard } from "./ProjectCard";

const project = {
  id: 1,
  title: "A",
  slug: "a",
  featuredImage: { id: 1, url: "/a.png", alt: "a" },
  updatedAt: "",
  createdAt: "",
} as Project;

describe("ProjectCard", () => {
  it("loads the first row's cover eagerly with high priority", () => {
    const html = renderToStaticMarkup(<ProjectCard project={project} index={0} />);
    expect(html).toContain('data-loading="eager"');
    expect(html).toContain('data-priority="high"');
  });

  it("lazy loads covers below the first row", () => {
    const html = renderToStaticMarkup(<ProjectCard project={project} index={3} />);
    expect(html).toContain('data-loading="lazy"');
    expect(html).not.toContain("data-priority");
  });

  it("shows a focus ring for keyboard users", () => {
    const html = renderToStaticMarkup(<ProjectCard project={project} index={0} />);
    expect(html).toContain(":focus-visible]:outline");
  });

  it("keeps block content out of the button (valid HTML, short accessible name)", () => {
    const html = renderToStaticMarkup(
      <ProjectCard project={{ ...project, layers: ["frontend"], shortDescription: "S" }} index={0} />,
    );
    expect(html.startsWith("<article")).toBe(true);
    const button = html.match(/<button[^>]*>(.*?)<\/button>/)?.[1] ?? "";
    expect(button).toBe("A");
    expect(html).toMatch(/<h3[^>]*><button/);
  });
});
