"use client";

import { useSyncExternalStore } from "react";
import {
  DEFAULT_FONT_MODE,
  readFontMode,
  setFontMode,
  subscribeFontMode,
} from "@/libs/font-preference";

/** Switches body text between the readable font and the pixel font. */
const FontToggle = () => {
  const mode = useSyncExternalStore(subscribeFontMode, readFontMode, () => DEFAULT_FONT_MODE);
  const isPixel = mode === "pixel";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isPixel}
      aria-label="Pixel font"
      title={isPixel ? "Switch to the easy-to-read font" : "Switch to the pixel font"}
      onClick={() => setFontMode(isPixel ? "readable" : "pixel")}
      className="btn-pixel btn-pixel--outline btn-pixel--small min-w-16">
      {/* Shows the font you switch to */}
      <span aria-hidden="true" className={isPixel ? "font-body normal-case" : "font-silkscreen"}>
        {isPixel ? "Aa" : "Px"}
      </span>
    </button>
  );
};

export { FontToggle };
