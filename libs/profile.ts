export const SOCIAL_PLATFORMS = ["github", "linkedin", "email", "x", "website"] as const;

export type SocialPlatform = (typeof SOCIAL_PLATFORMS)[number];

export const SOCIAL_LABELS: Record<SocialPlatform, string> = {
  github: "GitHub",
  linkedin: "LinkedIn",
  email: "Email",
  x: "X",
  website: "Website",
};

export type HeroStat = { value: string; label: string };

export type HeroContent = {
  badge: string;
  openToWork: boolean;
  name: string;
  description: string;
  stack: string[];
  stats: HeroStat[];
};

/** Hero fields of the Profile global as read from Payload (any of them may be empty). */
export type ProfileHeroFields = {
  badge?: string | null;
  openToWork?: boolean | null;
  name?: string | null;
  description?: string | null;
  stack?: { name?: string | null }[] | null;
  stats?: { value?: string | null; label?: string | null }[] | null;
};

/** What the hero shows when the CMS has nothing (or can't be read, e.g. a preview before the migration). */
export const DEFAULT_HERO: HeroContent = {
  badge: "Senior frontend developer",
  openToWork: true,
  name: "Prapat",
  description:
    "Senior Frontend Expert specializing in high-performance digital experiences. Engineering precision-grade interfaces with Next.js, Framer Motion, and scalable architecture. Over a decade of frontend leadership.",
  stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Payload CMS", "Vercel"],
  stats: [],
};

const text = (value: string | null | undefined) => value?.trim() ?? "";

export const getHeroContent = (profile: ProfileHeroFields | null): HeroContent => {
  const stack = (profile?.stack ?? []).map((s) => text(s.name)).filter(Boolean);
  const stats = (profile?.stats ?? [])
    .map((s) => ({ value: text(s.value), label: text(s.label) }))
    .filter((s) => s.value && s.label);

  return {
    badge: text(profile?.badge) || DEFAULT_HERO.badge,
    openToWork: profile?.openToWork ?? DEFAULT_HERO.openToWork,
    name: text(profile?.name) || DEFAULT_HERO.name,
    description: text(profile?.description) || DEFAULT_HERO.description,
    stack: stack.length ? stack : DEFAULT_HERO.stack,
    stats,
  };
};
