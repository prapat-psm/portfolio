// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import ErrorPage from "./error";

afterEach(cleanup);

describe("app error page", () => {
  it("tells the visitor something failed and offers a retry", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const retry = vi.fn();
    render(<ErrorPage error={new Error("boom")} retry={retry} />);

    expect(screen.getByRole("heading", { name: /game over/i })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /retry/i }));
    expect(retry).toHaveBeenCalledOnce();
  });

  it("links back to the home page", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    render(<ErrorPage error={new Error("boom")} retry={() => {}} />);
    expect(screen.getByRole("link", { name: /home/i }).getAttribute("href")).toBe("/");
  });

  it("shows the error id so it can be found in the server logs", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const error = Object.assign(new Error("boom"), { digest: "abc123" });
    render(<ErrorPage error={error} retry={() => {}} />);
    expect(screen.getByText(/abc123/)).toBeTruthy();
  });

  it("prints the error id in a color that passes WCAG AA on the card", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const error = Object.assign(new Error("boom"), { digest: "abc123" });
    render(<ErrorPage error={error} retry={() => {}} />);
    // text-outline (#6d758c) is only 3.8:1 on the card; on-surface-variant is 7.6:1
    expect(screen.getByText(/abc123/).className).toContain("text-on-surface-variant");
  });

  it("shows the 500 status in the pixel status card", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const error = Object.assign(new Error("boom"), { digest: "abc123" });
    render(<ErrorPage error={error} retry={() => {}} />);
    expect(screen.getByRole("heading", { level: 1, name: /500/ })).toBeTruthy();
  });
});
