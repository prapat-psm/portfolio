import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import type { Project } from "@/payload-types";

vi.mock("next/image", () => ({ default: () => <i /> }));

import ProjectDetailContent from "./ProjectDetailContent";

const project = {
  id: 1,
  title: "A",
  slug: "a",
  role: "Dev",
  shortDescription: "S",
  featuredImage: 1,
  updatedAt: "",
  createdAt: "",
} as Project;

describe("ProjectDetailContent", () => {
  it("uses h2/h3 so the page keeps a single h1", () => {
    const html = renderToStaticMarkup(<ProjectDetailContent project={project} />);
    expect(html).not.toContain("<h1");
    expect(html).not.toContain("<h4");
    expect(html).toMatch(/<h2[^>]*>A<\/h2>/);
    expect(html).toContain("<h3");
  });

  it("scales the title down on small screens", () => {
    const html = renderToStaticMarkup(<ProjectDetailContent project={project} />);
    expect(html).toMatch(/<h2 class="[^"]*text-3xl[^"]*md:text-5xl/);
  });
});
