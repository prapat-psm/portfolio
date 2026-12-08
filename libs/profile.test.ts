import { describe, expect, it } from "vitest";
import { DEFAULT_HERO, getHeroContent } from "./profile";

describe("getHeroContent", () => {
  it("falls back to the defaults when the profile can't be read", () => {
    expect(getHeroContent(null)).toEqual(DEFAULT_HERO);
  });

  it("falls back per field when values are empty", () => {
    expect(
      getHeroContent({ badge: "  ", name: null, description: "", openToWork: null, stack: [], stats: null }),
    ).toEqual(DEFAULT_HERO);
  });

  it("uses CMS values when set", () => {
    expect(
      getHeroContent({
        badge: "Full stack developer",
        name: "Prapat",
        description: "Builds end to end.",
        openToWork: false,
        stack: [{ name: "Node.js" }, { name: " " }, { name: "PostgreSQL" }],
        stats: [{ value: "10+", label: "Years" }, { value: "", label: "Empty" }],
      }),
    ).toMatchObject({
      badge: "Full stack developer",
      name: "Prapat",
      description: "Builds end to end.",
      openToWork: false,
      stack: ["Node.js", "PostgreSQL"],
      stats: [{ value: "10+", label: "Years" }],
    });
  });

  it("defaults availability, CTA and socials", () => {
    expect(DEFAULT_HERO.availabilityNote).toBeNull();
    expect(DEFAULT_HERO.cta).toEqual({ label: "Contact", href: "/contact" });
    expect(DEFAULT_HERO.socials).toEqual([]);
  });

  it("keeps the default href when only the CTA label is set, and drops unsafe links", () => {
    const hero = getHeroContent({
      availabilityNote: " Open to full stack roles ",
      cta: { label: "Hire me", href: "javascript:alert(1)" },
      socials: [
        { platform: "github", url: "https://github.com/x" },
        { platform: "website", url: "javascript:alert(1)" },
        { platform: "email", url: "mailto:a@b.co" },
      ],
    });
    expect(hero.availabilityNote).toBe("Open to full stack roles");
    expect(hero.cta).toEqual({ label: "Hire me", href: "/contact" });
    expect(hero.socials).toEqual([
      { platform: "github", url: "https://github.com/x" },
      { platform: "email", url: "mailto:a@b.co" },
    ]);
  });

  it("shows no stats by default, so no numbers are made up", () => {
    expect(DEFAULT_HERO.stats).toEqual([]);
  });
});
