import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import type { Project } from "@/payload-types";

vi.mock("next/image", () => ({ default: () => <i /> }));
vi.mock("./ProjectDialog", () => ({ ProjectDialog: () => null }));

import { ProjectList } from "./ProjectList";

const project = (id: number, layers: Project["layers"]): Project =>
  ({ id, title: `P${id}`, slug: `p${id}`, layers, featuredImage: 1, updatedAt: "", createdAt: "" }) as Project;

describe("ProjectList", () => {
  it("shows layer filters when projects have layers", () => {
    const html = renderToStaticMarkup(
      <ProjectList initialProjects={[project(1, ["frontend"]), project(2, ["frontend", "backend"])]} />,
    );
    expect(html).toContain(`aria-label="Filter projects by stack"`);
    expect(html).toContain("Full stack");
    expect(html).toContain("Backend / API");
  });

  it("hides filters when no project has layers", () => {
    const html = renderToStaticMarkup(<ProjectList initialProjects={[project(1, null)]} />);
    expect(html).not.toContain(`aria-label="Filter projects by stack"`);
  });

  it("shows layer tags on the card", () => {
    const html = renderToStaticMarkup(<ProjectList initialProjects={[project(1, ["database"])]} />);
    expect(html).toContain("Database");
  });
});
