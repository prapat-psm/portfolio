/** Error statuses the site has pixel-themed copy for. */
export const HTTP_ERROR_STATUSES = [401, 403, 404, 500, 503] as const;

export type HttpErrorStatus = (typeof HTTP_ERROR_STATUSES)[number];

export type StatusCopy = {
  /** HTTP status code shown on the card. */
  status: number;
  /** Short game-style title, e.g. "Game over". */
  title: string;
  /** One sentence telling the visitor what happened and what to do. */
  message: string;
};

const COPY: Record<HttpErrorStatus, Omit<StatusCopy, "status">> = {
  401: { title: "Insert coin", message: "You need to sign in to play this level." },
  403: { title: "Access denied", message: "This level is locked. You don't have access to it." },
  404: { title: "Level not found", message: "This page doesn't exist or has moved. Head back to the start." },
  500: { title: "Game over", message: "This page failed to load. Press retry to try again." },
  503: { title: "Under maintenance", message: "The site is being upgraded. Please come back in a few minutes." },
};

const isKnown = (status: number): status is HttpErrorStatus =>
  (HTTP_ERROR_STATUSES as readonly number[]).includes(status);

/**
 * Copy for an error status. Unknown 4xx codes reuse the 404 copy, unknown 5xx codes
 * the 500 copy; anything that is not an error status (or not an integer) becomes a 500.
 */
export function getStatusCopy(status: number): StatusCopy {
  if (!Number.isInteger(status)) return { status: 500, ...COPY[500] };
  if (isKnown(status)) return { status, ...COPY[status] };
  if (status >= 400 && status < 500) return { status, ...COPY[404] };
  if (status >= 500 && status < 600) return { status, ...COPY[500] };
  return { status: 500, ...COPY[500] };
}
