import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import type { Stack } from "@/payload-types";

const getStacks = vi.fn<() => Promise<Stack[]>>();
vi.mock("@/libs/data", () => ({ getStacks: () => getStacks() }));

import { Stacks } from ".";

const render = async () => renderToStaticMarkup(await Stacks({}));

describe("Stacks page section", () => {
  beforeEach(() => getStacks.mockReset());

  it("uses the page title as the page's only h1", async () => {
    getStacks.mockResolvedValue([
      { id: 1, title: "Frontend", icon: "zap", color: "text-lime-400", skills: [] } as unknown as Stack,
    ]);
    const html = await render();
    expect(html.match(/<h1/g)).toHaveLength(1);
    expect(html).toMatch(/<h1[^>]*>Tech Stacks<\/h1>/);
  });

  it("keeps the heading and shows an empty state when there are no stacks", async () => {
    getStacks.mockResolvedValue([]);
    const html = await render();
    expect(html).toMatch(/<h1[^>]*>Tech Stacks<\/h1>/);
    expect(html).toContain('role="status"');
    expect(html).not.toContain("<ul");
  });
});
