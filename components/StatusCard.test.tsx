// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { HTTP_ERROR_STATUSES } from "@/libs/http-status";
import { StatusCard } from "./StatusCard";

afterEach(cleanup);

describe("StatusCard", () => {
  it.each(HTTP_ERROR_STATUSES)("renders the %i page in the pixel theme", (status) => {
    const { container } = render(<StatusCard status={status} />);
    expect(screen.getByRole("heading", { level: 1, name: new RegExp(String(status)) })).toBeTruthy();
    expect(container.firstElementChild?.className).toContain("pixel-card");
    expect(container.firstChild).toMatchSnapshot();
  });

  it("shows the actions it is given", () => {
    render(<StatusCard status={404} actions={<button type="button">Retry</button>} />);
    expect(screen.getByRole("button", { name: "Retry" })).toBeTruthy();
  });

  it("can be announced as an alert", () => {
    render(<StatusCard status={500} role="alert" />);
    expect(screen.getByRole("alert")).toBeTruthy();
  });
});
