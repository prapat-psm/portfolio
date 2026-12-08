/** The steps of one page transition. The provider wires them to the canvas and the router. */
export type TransitionSteps = {
  /** Iris in: close the circle over the current page. */
  cover: () => Promise<void>;
  /** Client-side navigation (router.push). */
  push: () => void;
  /** Resolves when the new page has rendered. */
  waitForArrival: () => Promise<void>;
  /** Iris out: open the circle over the new page. */
  reveal: () => Promise<void>;
  /** Used when client navigation throws: a normal full page load. */
  fallback: () => void;
};

export type TransitionResult =
  | { ok: true }
  | { ok: false; reason: "timeout" }
  | { ok: false; reason: "error"; error: unknown };

const TIMED_OUT = Symbol("timeout");

/** Run an async step and swallow its failure, sync throws included. */
const attempt = (step: () => Promise<void>) => Promise.resolve().then(step).catch(() => {});

/**
 * Runs cover → navigate → wait → reveal and never rejects, so the overlay can't get stuck
 * over the page. A failed animation is skipped, a page that never arrives is revealed
 * after `timeoutMs`, and a navigation that throws falls back to a full page load.
 * Errors inside the new page are not handled here: the route's error.tsx shows them.
 */
export const runTransition = async (
  steps: TransitionSteps,
  timeoutMs: number,
): Promise<TransitionResult> => {
  let result: TransitionResult = { ok: true };

  try {
    await attempt(steps.cover);

    // Listen before navigating, so a fast route change can't be missed
    const arrival = attempt(steps.waitForArrival);
    await Promise.resolve();

    try {
      steps.push();
    } catch (error) {
      steps.fallback();
      return (result = { ok: false, reason: "error", error });
    }

    let timer: ReturnType<typeof setTimeout> | undefined;
    const outcome = await Promise.race([
      arrival,
      new Promise<typeof TIMED_OUT>((resolve) => {
        timer = setTimeout(() => resolve(TIMED_OUT), timeoutMs);
      }),
    ]);
    clearTimeout(timer);
    if (outcome === TIMED_OUT) result = { ok: false, reason: "timeout" };
    return result;
  } finally {
    await attempt(steps.reveal);
  }
};
