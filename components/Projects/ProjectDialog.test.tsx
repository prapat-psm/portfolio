// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import type { Project } from "@/payload-types";

vi.mock("next/dynamic", () => ({ default: () => () => null }));

import { ProjectDialog } from "./ProjectDialog";

afterEach(cleanup);

const project = {
  id: 1,
  title: "Alpha",
  slug: "alpha",
  shortDescription: "An alpha project",
  featuredImage: 1,
  updatedAt: "",
  createdAt: "",
} as Project;

describe("ProjectDialog", () => {
  it("is named by the project title and described by its summary", async () => {
    render(<ProjectDialog project={project} onOpenChange={() => {}} />);
    const dialog = await screen.findByRole("dialog", { name: "Alpha" });
    const descId = dialog.getAttribute("aria-describedby");
    expect(document.getElementById(descId ?? "")?.textContent).toBe("An alpha project");
  });

  it("has a close button with a visible focus style and no rounded corners", async () => {
    render(<ProjectDialog project={project} onOpenChange={() => {}} />);
    const close = await screen.findByRole("button", { name: "Close" });
    expect(close.className).toContain("focus-visible:");
    expect(close.className).not.toContain("outline-hidden");
    expect(close.className).not.toContain("rounded-full");
  });
});
