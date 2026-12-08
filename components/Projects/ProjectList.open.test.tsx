// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import type { Project } from "@/payload-types";

vi.mock("next/image", () => ({ default: () => <i /> }));
vi.mock("./ProjectDialog", () => ({
  ProjectDialog: ({ project }: { project: Project | null }) =>
    project ? <div role="dialog">{project.title}</div> : null,
}));

import { ProjectList } from "./ProjectList";

const projects = [
  { id: 1, title: "Alpha", slug: "alpha", featuredImage: 1, updatedAt: "", createdAt: "" },
  { id: 2, title: "Beta", slug: "beta", featuredImage: 1, updatedAt: "", createdAt: "" },
] as Project[];

afterEach(() => {
  cleanup();
  window.history.replaceState(null, "", "/");
});

describe("ProjectList ?open=", () => {
  it("opens the project named in the URL", async () => {
    window.history.replaceState(null, "", "/projects?open=beta");
    render(<ProjectList initialProjects={projects} />);
    expect((await screen.findByRole("dialog")).textContent).toBe("Beta");
  });

  it("opens nothing for an unknown slug", () => {
    window.history.replaceState(null, "", "/projects?open=nope");
    render(<ProjectList initialProjects={projects} />);
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
