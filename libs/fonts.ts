import { Pixelify_Sans, Press_Start_2P, Silkscreen } from "next/font/google";

const silkscreen = Silkscreen({
  variable: "--font-silkscreen",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const pixelifySans = Pixelify_Sans({
  variable: "--font-pixelify-sans",
  subsets: ["latin"],
  // Variable font: one file covers every weight
});

const pressStart2P = Press_Start_2P({
  variable: "--font-press-start-2p",
  subsets: ["latin"],
  weight: ["400"],
});

/** Font CSS variables for <html>. Shared by the site layout and the global 404 page. */
export const fontVariables = `${silkscreen.variable} ${pixelifySans.variable} ${pressStart2P.variable}`;
