// @vitest-environment jsdom
import { useEffect } from "react";
import { act, cleanup, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const router = { push: vi.fn(), prefetch: vi.fn() };
let pathname = "/";
vi.mock("next/navigation", () => ({
  useRouter: () => router,
  usePathname: () => pathname,
}));

import { PageTransitionProvider, usePageTransition } from "./PageTransitionProvider";

type Navigate = (href: string) => Promise<void> | void;
let navigate: Navigate;
const expose = (fn: Navigate) => (navigate = fn);
const Grab = () => {
  const ctx = usePageTransition();
  useEffect(() => {
    expose(ctx.navigate);
  }, [ctx]);
  return null;
};

const renderApp = () => {
  const view = render(
    <PageTransitionProvider>
      <Grab />
    </PageTransitionProvider>,
  );
  /** Simulate Next committing the new route. */
  const arrive = (path: string) => {
    pathname = path;
    view.rerender(
      <PageTransitionProvider>
        <Grab />
      </PageTransitionProvider>,
    );
  };
  return { ...view, arrive };
};

beforeEach(() => {
  pathname = "/";
  router.push.mockReset();
  router.prefetch.mockReset();
  vi.stubGlobal("matchMedia", () => ({ matches: false }));
  // jsdom has no canvas: the animation is skipped, the flow still runs
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
});

afterEach(cleanup);

describe("PageTransitionProvider page loading", () => {
  it("navigates once and finishes when the new page arrives", async () => {
    const { arrive, container } = renderApp();
    let done!: Promise<void> | void;
    await act(async () => {
      done = navigate("/projects");
    });
    expect(router.push).toHaveBeenCalledWith("/projects");

    act(() => arrive("/projects"));
    await act(async () => {
      await done;
    });
    expect(container.querySelector("canvas")?.style.display).toBe("none");

    // Not stuck: the next navigation runs too
    await act(async () => {
      navigate("/stacks");
    });
    expect(router.push).toHaveBeenLastCalledWith("/stacks");
  });

  it("ignores extra clicks while a transition is running", async () => {
    renderApp();
    await act(async () => {
      navigate("/projects");
      navigate("/contact");
    });
    expect(router.push).toHaveBeenCalledTimes(1);
  });

  it("does a full page load instead of throwing when the router fails", async () => {
    const assign = vi.fn();
    vi.stubGlobal("location", { ...window.location, assign });
    router.push.mockImplementation(() => {
      throw new Error("router broke");
    });
    renderApp();

    await act(async () => {
      await expect(navigate("/projects")).resolves.toBeUndefined();
    });
    expect(assign).toHaveBeenCalledWith("/projects");
  });

  it("reveals the page after the timeout when the new page never arrives", async () => {
    vi.useFakeTimers();
    const { container } = renderApp();
    let done!: Promise<void> | void;
    act(() => {
      done = navigate("/projects");
    });
    await act(async () => {
      await vi.advanceTimersByTimeAsync(6000);
      await done;
    });
    expect(container.querySelector("canvas")?.style.display).toBe("none");
    vi.useRealTimers();
  });

  it("navigates without the animation when reduced motion is on", async () => {
    vi.stubGlobal("matchMedia", () => ({ matches: true }));
    renderApp();
    await act(async () => {
      await navigate("/projects");
    });
    expect(router.push).toHaveBeenCalledWith("/projects");
  });
});
