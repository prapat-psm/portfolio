/**
 * Pure logic for the pixel iris page transition (a circle that closes, then opens).
 * The renderer (components/PageTransition) only draws what these functions decide.
 */

export type Grid = { cols: number; rows: number };

/** Cover the screen, or uncover it. */
export type TransitionMode = "cover" | "reveal";

/** What a single cell shows at a moment of the transition. */
export const CellPhase = {
  Empty: 0,
  /** The leading edge: drawn in an accent color, like the flashing tiles in Pokemon. */
  Edge: 1,
  Filled: 2,
} as const;
export type CellPhase = (typeof CellPhase)[keyof typeof CellPhase];

/** CI tokens from globals.css. */
export const TRANSITION_COLORS = {
  fill: "#060e20", // surface
  edges: ["#6063ee", "#a3a6ff", "#c180ff", "#8ce7ff"], // primary-dim, primary, secondary, tertiary
} as const;

export const CELL_SIZE = 32;
export const TRANSITION_MS = 520;
/** How long (as a share of the progress) a cell stays in its edge color. */
export const EDGE_WIDTH = 0.15;

export const gridFor = (width: number, height: number, cell = CELL_SIZE): Grid => ({
  cols: Math.max(1, Math.ceil(width / cell)),
  rows: Math.max(1, Math.ceil(height / cell)),
});

/**
 * For each cell (row-major), the progress 0..1 at which it starts to change.
 * Cover = iris in: the circle closes from the corners to the center.
 * Reveal = iris out: the circle opens from the center to the corners.
 */
export const irisDelays = ({ cols, rows }: Grid, mode: TransitionMode): Float32Array => {
  const delays = new Float32Array(cols * rows);
  const cx = (cols - 1) / 2;
  const cy = (rows - 1) / 2;
  const max = Math.hypot(cx, cy) || 1;
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const fromCenter = Math.hypot(c - cx, r - cy) / max;
      delays[r * cols + c] = mode === "cover" ? 1 - fromCenter : fromCenter;
    }
  return delays;
};

/** Phase of one cell at `progress` (0..1). Cover fills cells; reveal clears them in the same order. */
export const cellPhase = (delay: number, progress: number, mode: TransitionMode): CellPhase => {
  if (progress >= 1) return mode === "cover" ? CellPhase.Filled : CellPhase.Empty;
  // Delays are squeezed into 0..1-EDGE_WIDTH so the last cell also finishes its edge flash by progress 1
  const d = progress - delay * (1 - EDGE_WIDTH);
  if (d < 0) return mode === "cover" ? CellPhase.Empty : CellPhase.Filled;
  if (d < EDGE_WIDTH) return CellPhase.Edge;
  return mode === "cover" ? CellPhase.Filled : CellPhase.Empty;
};

/** Whether a click on a link should play the transition instead of the browser default. */
export const shouldTransition = (
  href: string,
  currentPath: string,
  event: { button: number; metaKey: boolean; ctrlKey: boolean; shiftKey: boolean; altKey: boolean },
  target?: string | null,
): boolean => {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false;
  if (target && target !== "_self") return false;
  if (!href.startsWith("/") || href.startsWith("//")) return false;
  const path = href.split(/[?#]/)[0] || "/";
  return path !== currentPath;
};
