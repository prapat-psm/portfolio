import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import type { Project } from "@/payload-types";

vi.mock("next/image", () => ({ default: () => <i /> }));
vi.mock("./ProjectDialog", () => ({ ProjectDialog: () => null }));

import { ProjectList } from "./ProjectList";

const many = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  title: `P${i + 1}`,
  slug: `p${i + 1}`,
  featuredImage: 1,
  updatedAt: "",
  createdAt: "",
})) as Project[];

describe("ProjectList keyboard focus", () => {
  it("never hides the focus ring and uses square pixel shapes", () => {
    const html = renderToStaticMarkup(<ProjectList initialProjects={many} />);
    expect(html).toContain("Load More Projects");
    expect(html).not.toContain("outline-hidden");
    expect(html).not.toContain("rounded-full");
    expect(html).toContain("focus-visible:");
  });
});
