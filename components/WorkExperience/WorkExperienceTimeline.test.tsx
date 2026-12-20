// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { WorkExperienceTimeline } from "./WorkExperienceTimeline";

vi.mock("./WorkExperienceItem", () => ({
  WorkExperienceItem: ({ experience }: { experience: { role: string } }) => <li>{experience.role}</li>,
}));

afterEach(cleanup);

describe("WorkExperienceTimeline", () => {
  it("renders the page title as the only h1", () => {
    render(<WorkExperienceTimeline experiences={[]} />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1, name: "Work Experiences" })).toBeTruthy();
  });

  it("shows a friendly empty state instead of a blank page", () => {
    render(<WorkExperienceTimeline experiences={[]} />);
    expect(screen.queryByRole("list")).toBeNull();
    expect(screen.getByRole("status").textContent).toMatch(/no work experience/i);
  });

  it("renders the experiences as an ordered list", () => {
    render(
      <WorkExperienceTimeline
        experiences={[{ id: 1, role: "A" }, { id: 2, role: "B" }] as never}
      />,
    );
    expect(screen.getByRole("list").tagName).toBe("OL");
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
  });
});
