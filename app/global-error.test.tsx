// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import GlobalError from "./global-error";

afterEach(cleanup);

describe("global error page (root layout failed)", () => {
  it("renders a full document with inline styles only", () => {
    const error = Object.assign(new Error("boom"), { digest: "abc123" });
    const html = renderToStaticMarkup(<GlobalError error={error} retry={() => {}} />);
    expect(html.startsWith("<html")).toBe(true);
    // Global CSS is not loaded here, so Tailwind classes would do nothing
    expect(html).not.toContain("class=");
    expect(html).toMatchSnapshot();
  });

  it("offers a retry and a full page load home", () => {
    // Logs the error, and jsdom warns about <html> inside a div
    vi.spyOn(console, "error").mockImplementation(() => {});
    const retry = vi.fn();
    render(<GlobalError error={new Error("boom")} retry={retry} />);

    expect(screen.getByRole("heading", { name: /game over/i })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /retry/i }));
    expect(retry).toHaveBeenCalledOnce();
    expect(screen.getByRole("link", { name: /home/i }).getAttribute("href")).toBe("/");
  });
});
