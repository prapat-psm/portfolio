// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ContactFormState } from "@/libs/schemas/contact";

const submitContactForm = vi.fn<
  (prev: ContactFormState, fd: FormData) => Promise<ContactFormState>
>();

vi.mock("@/app/actions/contact", () => ({
  submitContactForm: (prev: ContactFormState, fd: FormData) => submitContactForm(prev, fd),
}));

// next/script needs the Next runtime; call onReady right away like a cached script.
vi.mock("next/script", () => ({
  default: ({ onReady }: { onReady?: () => void }) => {
    onReady?.();
    return null;
  },
}));

const { Form } = await import("./Form");

const fill = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });

const fillValid = () => {
  fill("Company", "Acme");
  fill("Email", "visitor@acme.com");
  fill("Telephone", "0990000000");
};

const submit = () =>
  act(async () => {
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));
  });

beforeEach(() => {
  submitContactForm.mockReset().mockResolvedValue({ success: true, timestamp: 1 });
});

afterEach(() => {
  cleanup();
  delete window.turnstile;
});

describe("Contact Form", () => {
  it("does not call the server when client validation fails", async () => {
    render(<Form />);
    await submit();

    await screen.findByText("Company name is required");
    expect(submitContactForm).not.toHaveBeenCalled();
  });

  it("sends the form data when the input is valid", async () => {
    render(<Form />);
    fillValid();
    await submit();

    await waitFor(() => expect(submitContactForm).toHaveBeenCalledTimes(1));
    const fd = submitContactForm.mock.calls[0][1];
    expect(fd.get("company")).toBe("Acme");
    expect(fd.get("email")).toBe("visitor@acme.com");
  });

  it("links field errors to their inputs for screen readers", async () => {
    render(<Form />);
    await submit();

    const input = await waitFor(() => {
      const el = screen.getByLabelText("Company");
      expect(el.getAttribute("aria-invalid")).toBe("true");
      return el;
    });
    const errorId = input.getAttribute("aria-describedby");
    expect(errorId && document.getElementById(errorId)?.textContent).toBe(
      "Company name is required",
    );
  });

  it("announces a server error as an alert", async () => {
    submitContactForm.mockResolvedValue({
      success: false,
      error: "Too many messages. Please try again later.",
      timestamp: 2,
    });
    render(<Form />);
    fillValid();
    await submit();

    expect((await screen.findByRole("alert")).textContent).toMatch(/too many messages/i);
  });

  it("announces success in a live region", async () => {
    render(<Form />);
    fillValid();
    await submit();

    await waitFor(() =>
      expect(screen.getByRole("status").textContent).toMatch(/sent/i),
    );
  });

  it("clears the form after every successful send, not only the first", async () => {
    submitContactForm
      .mockResolvedValueOnce({ success: true, timestamp: 1 })
      .mockResolvedValueOnce({ success: true, timestamp: 2 });
    render(<Form />);

    fillValid();
    await submit();
    await waitFor(() => expect(submitContactForm).toHaveBeenCalledTimes(1));
    await waitFor(() =>
      expect((screen.getByLabelText("Company") as HTMLInputElement).value).toBe(""),
    );

    // New values: React ignores a change event that repeats its last known value.
    fill("Company", "Globex");
    fill("Email", "visitor@globex.com");
    fill("Telephone", "0991111111");
    await act(async () => {
      fireEvent.submit(screen.getByLabelText("Company").closest("form")!);
    });
    await waitFor(() => expect(submitContactForm).toHaveBeenCalledTimes(2));
    await waitFor(() =>
      expect((screen.getByLabelText("Company") as HTMLInputElement).value).toBe(""),
    );
  });

  it("clears the status while sending so a 2nd success is announced again", async () => {
    let finish: (s: ContactFormState) => void = () => {};
    submitContactForm
      .mockResolvedValueOnce({ success: true, timestamp: 1 })
      .mockReturnValueOnce(new Promise((r) => (finish = r)));
    render(<Form />);

    fillValid();
    await submit();
    await waitFor(() => expect(screen.getByRole("status").textContent).toMatch(/sent/i));

    fill("Company", "Globex");
    fill("Email", "visitor@globex.com");
    fill("Telephone", "0991111111");
    await act(async () => {
      fireEvent.submit(screen.getByLabelText("Company").closest("form")!);
    });
    await waitFor(() => expect(screen.getByRole("status").textContent).toBe(""));

    await act(async () => finish({ success: true, timestamp: 2 }));
    await waitFor(() => expect(screen.getByRole("status").textContent).toMatch(/sent/i));
  });

  it("renders Turnstile explicitly so it works after client-side navigation", () => {
    const renderWidget = vi.fn(() => "widget-1");
    const remove = vi.fn();
    window.turnstile = { render: renderWidget, reset: vi.fn(), remove };

    const { unmount } = render(<Form turnstileSiteKey="site-key" />);
    expect(renderWidget).toHaveBeenCalledWith(
      expect.any(HTMLElement),
      expect.objectContaining({ sitekey: "site-key" }),
    );

    unmount();
    expect(remove).toHaveBeenCalledWith("widget-1");
  });
});
