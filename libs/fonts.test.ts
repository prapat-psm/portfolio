import { beforeEach, describe, expect, it, vi } from "vitest";

// next/font only works inside the Next compiler: stub each loader so the module can load.
const calls: Record<string, unknown> = {};
vi.mock("next/font/google", () => {
  const loader = (name: string) => (options: { variable: string }) => {
    calls[name] = options;
    return { variable: `var-${options.variable}`, className: name, style: {} };
  };
  return {
    Chakra_Petch: loader("Chakra_Petch"),
    Press_Start_2P: loader("Press_Start_2P"),
    Silkscreen: loader("Silkscreen"),
  };
});

describe("site fonts", () => {
  beforeEach(() => vi.resetModules());

  it("loads a readable body font next to the pixel fonts", async () => {
    const { fontVariables } = await import("./fonts");
    expect(fontVariables.split(" ").sort()).toEqual(
      ["var---font-body", "var---font-press-start-2p", "var---font-silkscreen"].sort(),
    );
  });

  it("uses Chakra Petch for body text, swapped in without blocking render", async () => {
    await import("./fonts");
    expect(calls.Chakra_Petch).toMatchObject({
      variable: "--font-body",
      subsets: ["latin"],
      weight: ["400", "600"],
      display: "swap",
    });
  });
});
