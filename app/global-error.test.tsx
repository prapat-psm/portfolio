// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { getStatusCopy } from "@/libs/http-status";

vi.mock("@/libs/fonts", () => ({ fontVariables: "font-vars" }));

const { default: GlobalError } = await import("./global-error");

afterEach(cleanup);

describe("global error page (root layout failed)", () => {
  it("renders a full document with the font variables and inline styles only", () => {
    const error = Object.assign(new Error("boom"), { digest: "abc123" });
    const html = renderToStaticMarkup(<GlobalError error={error} retry={() => {}} />);
    expect(html).toMatch(/^<html lang="en" class="font-vars">/);
    // Global CSS is not loaded here, so Tailwind classes would do nothing
    expect(html.replace('class="font-vars"', "")).not.toContain("class=");
  });

  it("sets a mobile viewport, since the root layout's metadata is not rendered", () => {
    const html = renderToStaticMarkup(<GlobalError error={new Error("boom")} retry={() => {}} />);
    expect(html).toContain('<meta name="viewport" content="width=device-width, initial-scale=1"/>');
  });

  it("uses the pixel fonts, not the browser monospace", () => {
    const html = renderToStaticMarkup(<GlobalError error={new Error("boom")} retry={() => {}} />);
    expect(html).toContain("var(--font-press-start-2p)");
    expect(html).toContain("var(--font-silkscreen)");
  });

  it("shows the same 500 status and copy as the in-site error page", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    render(<GlobalError error={new Error("boom")} retry={() => {}} />);
    const copy = getStatusCopy(500);
    expect(screen.getByRole("heading", { level: 1, name: new RegExp(`500.*${copy.title}`, "i") })).toBeTruthy();
    expect(screen.getByText(copy.message)).toBeTruthy();
  });

  it("offers a retry and a full page load home", () => {
    // Logs the error, and jsdom warns about <html> inside a div
    vi.spyOn(console, "error").mockImplementation(() => {});
    const retry = vi.fn();
    render(<GlobalError error={new Error("boom")} retry={retry} />);

    fireEvent.click(screen.getByRole("button", { name: /retry/i }));
    expect(retry).toHaveBeenCalledOnce();
    expect(screen.getByRole("link", { name: /home/i }).getAttribute("href")).toBe("/");
  });
});
