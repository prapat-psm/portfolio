// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { WorkExperience } from "@/payload-types";
import { WorkExperienceTimeline } from "./WorkExperienceTimeline";

const job = (id: number, role: string): WorkExperience => ({
  id,
  role,
  companyName: "Co",
  yearStart: "2022-01-01T12:00:00.000Z",
  description: { root: { type: "root", children: [], direction: null, format: "", indent: 0, version: 1 } },
  updatedAt: "",
  createdAt: "",
});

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
    expect(screen.getByText(/no work experience/i)).toBeTruthy();
  });

  it("renders the experiences as an ordered list", () => {
    render(
      <WorkExperienceTimeline
        experiences={[job(1, "A"), job(2, "B")]}
      />,
    );
    expect(screen.getByRole("list").tagName).toBe("OL");
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
  });
});
