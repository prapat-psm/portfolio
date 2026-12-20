// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { SectionHeader } from "./SectionHeader";

afterEach(cleanup);

describe("SectionHeader", () => {
  it("renders an h2 by default", () => {
    render(<SectionHeader title="Stacks" description="d" />);
    expect(screen.getByRole("heading", { level: 2, name: "Stacks" })).toBeTruthy();
  });

  it("can render the title as the page h1", () => {
    render(<SectionHeader as="h1" title="Work Experiences" description="d" />);
    expect(screen.getByRole("heading", { level: 1, name: "Work Experiences" })).toBeTruthy();
  });
});
