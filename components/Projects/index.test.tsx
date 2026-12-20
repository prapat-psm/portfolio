import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

const getProjects = vi.fn();
vi.mock("@/libs/data", () => ({ getProjects: () => getProjects() }));
vi.mock("./ProjectList", () => ({ ProjectList: () => <div data-list /> }));

import { Projects } from "./index";

describe("Projects section", () => {
  it("keeps the heading and shows an empty state when there are no projects", async () => {
    getProjects.mockResolvedValueOnce([]);
    const html = renderToStaticMarkup(await Projects({}));
    expect(html).toContain("<h1");
    expect(html).toContain("No projects to show yet");
    expect(html).not.toContain("data-list");
  });

  it("renders the page heading as h1 and the list", async () => {
    getProjects.mockResolvedValueOnce([{ id: 1 }]);
    const html = renderToStaticMarkup(await Projects({}));
    expect(html).toMatch(/<h1[^>]*>Projects<\/h1>/);
    expect(html).toContain("data-list");
  });
});
