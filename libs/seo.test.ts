import { describe, expect, it } from "vitest";
import { DEFAULT_HERO } from "./profile";
import { buildPersonJsonLd, buildSiteMetadata, serializeJsonLd } from "./seo";

describe("buildSiteMetadata", () => {
  it("builds the title from name and badge", () => {
    expect(buildSiteMetadata(DEFAULT_HERO).title).toBe("Prapat · Senior frontend developer");
  });

  it("uses the first sentence of the description, at most 160 chars", () => {
    const { description } = buildSiteMetadata(DEFAULT_HERO);
    expect(description).toBe(
      "Senior Frontend Expert specializing in high-performance digital experiences.",
    );
    const long = buildSiteMetadata({ ...DEFAULT_HERO, description: "a".repeat(300) }).description;
    expect(long.length).toBeLessThanOrEqual(160);
    expect(long.endsWith("…")).toBe(true);
  });
});

describe("buildPersonJsonLd", () => {
  it("describes the person with job title, skills and http(s) profiles only", () => {
    const data = buildPersonJsonLd(
      {
        ...DEFAULT_HERO,
        badge: "Full stack developer",
        socials: [
          { platform: "github", url: "https://github.com/x" },
          { platform: "email", url: "mailto:a@b.co" },
        ],
      },
      "https://prapat.dev",
    );
    expect(data).toMatchObject({
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Prapat Prapatsornmanu",
      jobTitle: "Full stack developer",
      url: "https://prapat.dev",
      knowsAbout: DEFAULT_HERO.stack,
      sameAs: ["https://github.com/x"],
    });
  });
});

describe("serializeJsonLd", () => {
  it("escapes < so CMS text can't close the script tag", () => {
    const out = serializeJsonLd({ a: "</script><script>alert(1)</script>" });
    expect(out).not.toContain("</script>");
    expect(JSON.parse(out)).toEqual({ a: "</script><script>alert(1)</script>" });
  });
});
