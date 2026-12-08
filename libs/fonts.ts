import { Chakra_Petch, Press_Start_2P, Silkscreen } from "next/font/google";

/** Readable text: paragraphs, descriptions, form input. Squared shapes fit the pixel grid. */
const chakraPetch = Chakra_Petch({
  variable: "--font-body",
  // Add "thai" when the site has Thai content: browsers only fetch it for Thai glyphs (unicode-range)
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

/** Pixel accents: headings, labels, tags, buttons, nav. */
const silkscreen = Silkscreen({
  variable: "--font-silkscreen",
  subsets: ["latin"],
  weight: ["400", "700"],
});

/** Display titles. */
const pressStart2P = Press_Start_2P({
  variable: "--font-press-start-2p",
  subsets: ["latin"],
  weight: ["400"],
});

/** Font CSS variables for <html>. Shared by the site layout and the global 404 page. */
export const fontVariables = `${chakraPetch.variable} ${silkscreen.variable} ${pressStart2P.variable}`;
