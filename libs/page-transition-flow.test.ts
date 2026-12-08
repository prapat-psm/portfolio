import { describe, expect, it, vi } from "vitest";
import { runTransition, type TransitionSteps } from "./page-transition-flow";

/** Steps that record the order they ran in. */
const makeSteps = (overrides: Partial<TransitionSteps> = {}) => {
  const log: string[] = [];
  // Like the real router: the new page arrives after push
  let arrive = () => {};
  const arrived = new Promise<void>((resolve) => (arrive = resolve));
  const steps: TransitionSteps = {
    cover: vi.fn(async () => void log.push("cover")),
    push: vi.fn(() => {
      log.push("push");
      arrive();
    }),
    waitForArrival: vi.fn(() => arrived.then(() => void log.push("arrived"))),
    reveal: vi.fn(async () => void log.push("reveal")),
    fallback: vi.fn(() => void log.push("fallback")),
    ...overrides,
  };
  return { steps, log };
};

describe("runTransition", () => {
  it("covers, navigates, waits for the new page, then reveals", async () => {
    const { steps, log } = makeSteps();
    await expect(runTransition(steps, 1000)).resolves.toEqual({ ok: true });
    expect(log).toEqual(["cover", "push", "arrived", "reveal"]);
    expect(steps.fallback).not.toHaveBeenCalled();
  });

  it("still reveals when the new page never arrives (slow or offline)", async () => {
    vi.useFakeTimers();
    const { steps, log } = makeSteps({ waitForArrival: () => new Promise(() => {}) });
    const done = runTransition(steps, 6000);
    await vi.advanceTimersByTimeAsync(6000);
    await expect(done).resolves.toEqual({ ok: false, reason: "timeout" });
    expect(log).toEqual(["cover", "push", "reveal"]);
    vi.useRealTimers();
  });

  it("falls back to a full page load and reveals when navigation throws", async () => {
    const error = new Error("router broke");
    const { steps, log } = makeSteps({
      push: () => {
        throw error;
      },
    });
    await expect(runTransition(steps, 1000)).resolves.toEqual({ ok: false, reason: "error", error });
    expect(log).toEqual(["cover", "fallback", "reveal"]);
  });

  it("still navigates when the cover animation fails", async () => {
    const { steps, log } = makeSteps({ cover: () => Promise.reject(new Error("no canvas")) });
    await expect(runTransition(steps, 1000)).resolves.toMatchObject({ ok: true });
    expect(log).toEqual(["push", "arrived", "reveal"]);
  });

  it("handles a step that throws instead of rejecting", async () => {
    const { steps, log } = makeSteps({
      cover: () => {
        throw new Error("getContext failed");
      },
    });
    await expect(runTransition(steps, 1000)).resolves.toEqual({ ok: true });
    expect(log).toEqual(["push", "arrived", "reveal"]);
  });

  it("never rejects, even when the reveal animation fails", async () => {
    const { steps } = makeSteps({ reveal: () => Promise.reject(new Error("no canvas")) });
    await expect(runTransition(steps, 1000)).resolves.toEqual({ ok: true });
  });
});
