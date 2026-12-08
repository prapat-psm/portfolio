import type { HeroContent } from "./profile";

const FULL_NAME = "Prapat Prapatsornmanu";
const MAX_DESCRIPTION = 160;

const firstSentence = (text: string) => {
  const match = text.match(/^.+?[.!?](\s|$)/);
  const sentence = (match ? match[0] : text).trim();
  return sentence.length <= MAX_DESCRIPTION
    ? sentence
    : `${sentence.slice(0, MAX_DESCRIPTION - 1).trimEnd()}…`;
};

/** Default page title and meta description, read from the Profile hero. */
export const buildSiteMetadata = (hero: HeroContent) => ({
  title: `${hero.name} · ${hero.badge}`,
  description: firstSentence(hero.description),
});

/** schema.org Person for the root layout, so search engines show the current job title. */
export const buildPersonJsonLd = (hero: HeroContent, siteUrl: string) => ({
  "@context": "https://schema.org",
  "@type": "Person",
  name: FULL_NAME,
  jobTitle: hero.badge,
  description: hero.description,
  url: siteUrl,
  knowsAbout: hero.stack,
  sameAs: hero.socials.map((s) => s.url).filter((url) => /^https?:\/\//.test(url)),
});

/** JSON for a <script type="application/ld+json">, with `<` escaped (Next.js JSON-LD guide). */
export const serializeJsonLd = (data: object) => JSON.stringify(data).replace(/</g, "\\u003c");
