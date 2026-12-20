// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { WorkExperience } from "@/payload-types";
import { WorkExperienceItem } from "./WorkExperienceItem";

vi.mock("./Reveal", () => ({
  Reveal: ({ children, className }: { children: React.ReactNode; className?: string }) => (
    <div className={className}>{children}</div>
  ),
}));
vi.mock("../RichText", () => ({ RichText: () => <p>description</p> }));

afterEach(cleanup);

const base: WorkExperience = {
  id: 1,
  companyName: "Studio Craftsmanship",
  role: "Senior Frontend Developer",
  location: "Bangkok",
  yearStart: "2022-01-01T12:00:00.000Z",
  yearEnd: "2026-04-01T12:00:00.000Z",
  isCurrent: false,
  description: { root: { type: "root", children: [], direction: null, format: "", indent: 0, version: 1 } },
  skills: [{ id: 7, name: "React", updatedAt: "", createdAt: "" }],
  updatedAt: "",
  createdAt: "",
};

const renderItem = (exp: Partial<WorkExperience> = {}) =>
  render(
    <ol>
      <WorkExperienceItem experience={{ ...base, ...exp }} />
    </ol>,
  );

describe("WorkExperienceItem", () => {
  it("is a list item with the role as a level-2 heading under the page h1", () => {
    const { container } = renderItem();
    expect(container.querySelector("ol > li")).toBeTruthy();
    expect(screen.getByRole("heading", { level: 2, name: "Senior Frontend Developer" })).toBeTruthy();
  });

  it("marks the period up with machine-readable <time> elements", () => {
    const { container } = renderItem();
    const times = [...container.querySelectorAll("time")].map((t) => t.getAttribute("dateTime"));
    expect(times).toEqual(["2022-01", "2026-04"]);
    expect(container.textContent).toContain("Jan 2022 — Apr 2026");
  });

  it("shows Present for the current job", () => {
    const { container } = renderItem({ isCurrent: true, yearEnd: null });
    expect(container.textContent).toContain("Present");
    expect(container.querySelectorAll("time")).toHaveLength(1);
  });

  it("hides the decorative separator from screen readers", () => {
    renderItem();
    expect(screen.getByText("•").getAttribute("aria-hidden")).toBe("true");
  });

  it("lets long company names and the location wrap instead of overflowing on mobile", () => {
    renderItem();
    const company = screen.getByText("Studio Craftsmanship");
    expect(company.parentElement?.className).toContain("flex-wrap");
    expect(company.className).toContain("break-words");
  });

  it("keeps each date on one line so the period only breaks at the dash", () => {
    const { container } = renderItem();
    for (const t of container.querySelectorAll("time")) expect(t.className).toContain("whitespace-nowrap");
  });

  it("skips the start <time> when the start date is missing", () => {
    const { container } = renderItem({ yearStart: "" });
    expect([...container.querySelectorAll("time")].every((t) => t.textContent)).toBe(true);
  });

  it("names the company in the skills list label", () => {
    renderItem();
    expect(screen.getByRole("list", { name: "Skills used at Studio Craftsmanship" })).toBeTruthy();
  });

  it("lists the skills", () => {
    renderItem();
    expect(screen.getByText("React")).toBeTruthy();
  });
});
