// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import type { Project } from "@/payload-types";

vi.mock("next/image", () => ({ default: () => <i /> }));
vi.mock("next/dynamic", () => ({ default: () => () => null }));

import { ProjectList } from "./ProjectList";

afterEach(cleanup);

const projects = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  title: `P${i + 1}`,
  slug: `p${i + 1}`,
  featuredImage: 1,
  updatedAt: "",
  createdAt: "",
})) as Project[];

describe("ProjectList focus and announcements", () => {
  it("returns focus to the card that opened the dialog", async () => {
    render(<ProjectList initialProjects={projects} />);
    const opener = screen.getByRole("button", { name: "P2" });
    opener.focus();
    fireEvent.click(opener);
    await screen.findByRole("dialog", { name: "P2" });
    fireEvent.keyDown(document.activeElement ?? document.body, { key: "Escape" });
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await waitFor(() => expect(document.activeElement).toBe(opener));
  });

  it("announces how many projects are shown", () => {
    render(<ProjectList initialProjects={projects} />);
    const status = screen.getByRole("status");
    expect(status.textContent).toBe("Showing 9 of 12 projects");
    fireEvent.click(screen.getByRole("button", { name: /Load More/i }));
    expect(status.textContent).toBe("Showing 12 of 12 projects");
  });
});
