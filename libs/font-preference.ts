/** "readable" = Chakra Petch body text (default), "pixel" = Silkscreen everywhere. */
export const FONT_MODES = ["readable", "pixel"] as const;

export type FontMode = (typeof FONT_MODES)[number];

export const DEFAULT_FONT_MODE: FontMode = "readable";
export const FONT_STORAGE_KEY = "font-mode";

export const parseFontMode = (value: unknown): FontMode =>
  (FONT_MODES as readonly unknown[]).includes(value) ? (value as FontMode) : DEFAULT_FONT_MODE;

/** Current mode, from `<html data-font>` (set by the init script or a toggle). */
export const readFontMode = (): FontMode => parseFontMode(document.documentElement.dataset.font);

/** Applies the mode to `<html>` and remembers it. Storage errors (private mode) are ignored. */
export function setFontMode(mode: FontMode) {
  const root = document.documentElement;
  if (mode === DEFAULT_FONT_MODE) delete root.dataset.font;
  else root.dataset.font = mode;

  try {
    localStorage.setItem(FONT_STORAGE_KEY, mode);
  } catch {
    // Choice still applies for this visit
  }
}

/** Calls `listener` whenever `<html data-font>` changes, so every toggle stays in sync. */
export function subscribeFontMode(listener: () => void) {
  const observer = new MutationObserver(listener);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-font"] });
  return () => observer.disconnect();
}

/**
 * Inline <head> script: applies a saved pixel choice before first paint, so the page
 * doesn't flash in the readable font. Keep it tiny and dependency-free.
 */
export const fontModeInitScript = `try{if(localStorage.getItem(${JSON.stringify(
  FONT_STORAGE_KEY,
)})==="pixel")document.documentElement.dataset.font="pixel"}catch(e){}`;
