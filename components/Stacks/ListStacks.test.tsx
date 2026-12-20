import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import type { Stack } from "@/payload-types";
import { ListStacks } from "./ListStacks";

const stack = (over: Partial<Stack>): Stack =>
  ({
    id: 1,
    title: "Frontend",
    icon: "bracket",
    color: "text-violet-400",
    skills: [],
    updatedAt: "",
    createdAt: "",
    ...over,
  }) as Stack;

const render = (stacks: Stack[]) => renderToStaticMarkup(<ListStacks stacks={stacks} />);

describe("ListStacks", () => {
  it("renders the stacks as a list, one item per stack", () => {
    const html = render([stack({ id: 1 }), stack({ id: 2, title: "Backend" })]);
    expect(html).toMatch(/^<ul/);
    expect(html.match(/<li class="pixel-card/g)).toHaveLength(2);
  });

  it("shows populated skills and skips unpopulated relation ids", () => {
    const html = render([
      stack({
        skills: [{ id: 7, name: "React", updatedAt: "", createdAt: "" }, 9],
      }),
    ]);
    expect(html).toContain(">React</li>");
    expect(html.match(/pixel-tag/g)).toHaveLength(1);
  });

  it("omits the tag row when no skill is populated", () => {
    const html = render([stack({ skills: [9] })]);
    expect(html).not.toContain("pixel-tag");
  });

  it("hides the decorative icon from screen readers", () => {
    const html = render([stack({ icon: "database" })]);
    expect(html).toMatch(/<svg[^>]*aria-hidden="true"/);
  });

  it("lifts on hover with motion, not a CSS transform that motion overrides", () => {
    const html = render([stack({})]);
    expect(html).not.toContain("hover:-translate-y");
  });

  it("uses a font class that exists in the theme for the card title", () => {
    const html = render([stack({})]);
    expect(html).not.toContain("font-headline");
    expect(html).toMatch(/<h3[^>]*font-pixelify-sans/);
  });
});
