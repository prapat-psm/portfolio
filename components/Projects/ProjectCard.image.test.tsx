// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { Project } from "@/payload-types";

vi.mock("next/image", () => ({
  default: ({ onError, alt }: { onError?: () => void; alt: string }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img alt={alt} onError={onError} />
  ),
}));

import { ProjectCard } from "./ProjectCard";

afterEach(cleanup);

const project = {
  id: 1,
  title: "A",
  slug: "a",
  featuredImage: { id: 1, url: "/a.png", alt: "cover" },
  updatedAt: "",
  createdAt: "",
} as Project;

describe("ProjectCard cover", () => {
  it("stops the loader and shows a fallback when the cover fails to load", () => {
    render(<ProjectCard project={project} />);
    expect(screen.getByText("LOADING...")).toBeTruthy();
    fireEvent.error(screen.getByAltText("cover"));
    expect(screen.queryByText("LOADING...")).toBeNull();
    expect(screen.getByText("NO IMAGE")).toBeTruthy();
  });
});
