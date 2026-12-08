// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { setFontMode } from "@/libs/font-preference";
import { FontToggle } from "./FontToggle";

afterEach(() => {
  cleanup();
  delete document.documentElement.dataset.font;
  localStorage.clear();
});

describe("FontToggle", () => {
  it("starts on the readable font", () => {
    render(<FontToggle />);
    expect(screen.getByRole("switch", { name: /pixel font/i }).getAttribute("aria-checked")).toBe("false");
  });

  it("switches the whole page to the pixel font and back", async () => {
    render(<FontToggle />);
    const toggle = screen.getByRole("switch", { name: /pixel font/i });

    await act(async () => fireEvent.click(toggle));
    expect(document.documentElement.dataset.font).toBe("pixel");
    expect(toggle.getAttribute("aria-checked")).toBe("true");

    await act(async () => fireEvent.click(toggle));
    expect(document.documentElement.dataset.font).toBeUndefined();
    expect(toggle.getAttribute("aria-checked")).toBe("false");
  });

  it("stays in sync with another toggle on the page", async () => {
    render(<FontToggle />);
    await act(async () => {
      setFontMode("pixel");
      await Promise.resolve();
    });
    expect(screen.getByRole("switch").getAttribute("aria-checked")).toBe("true");
  });
});
