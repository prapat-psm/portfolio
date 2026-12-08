// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { NotFoundCard } from "./NotFoundCard";

afterEach(cleanup);

describe("NotFoundCard (404)", () => {
  it("says the page doesn't exist", () => {
    render(<NotFoundCard />);
    expect(screen.getByRole("heading", { name: /404/ })).toBeTruthy();
    expect(screen.getByText(/level not found/i)).toBeTruthy();
  });

  it("links back home and to the projects", () => {
    render(<NotFoundCard />);
    expect(screen.getByRole("link", { name: /home/i }).getAttribute("href")).toBe("/");
    expect(screen.getByRole("link", { name: /projects/i }).getAttribute("href")).toBe("/projects");
  });

  it("matches the pixel 404 card", () => {
    const { container } = render(<NotFoundCard />);
    expect(container.firstChild).toMatchSnapshot();
  });
});
