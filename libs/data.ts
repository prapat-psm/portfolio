import "server-only";

import { unstable_cache } from "next/cache";
import { getPayload } from "payload";
import config from "@payload-config";
import { CACHE_TAGS } from "@/libs/cache-tags";

// Payload's admin routes don't support `cacheComponents` yet, so `"use cache"`
// can't be enabled. `unstable_cache` + tags gives the same on-demand revalidation.

/**
 * How relations are read: `depth: 1` joins each relation once (no nested media/skills
 * inside skills), and `populate` keeps only the fields the UI renders from related docs.
 * Smaller rows from Postgres and a smaller cached payload.
 */
export const RELATION_QUERY = {
  depth: 1,
  populate: {
    skills: { name: true },
    media: { url: true, alt: true, filename: true, width: true, height: true },
    resumes: { url: true, filename: true, updatedAt: true },
    projects: { title: true, slug: true, shortDescription: true, layers: true },
  },
} as const;

const getCachedProjects = unstable_cache(
  async () => {
    const payload = await getPayload({ config });
    const { docs } = await payload.find({
      collection: "projects",
      ...RELATION_QUERY,
      sort: "_order",
      limit: 0,
    });
    return docs;
  },
  ["projects"],
  { tags: [CACHE_TAGS.projects] },
);

/**
 * All projects, or [] if they can't be read (e.g. a Vercel preview on the prod DB before a
 * migration adds a column): the section then hides instead of failing the build. Not cached.
 */
export const getProjects = async () => {
  try {
    return await getCachedProjects();
  } catch (err) {
    console.error("Could not read projects, hiding the section:", err);
    return [];
  }
};

const getCachedStacks = unstable_cache(
  async () => {
    const payload = await getPayload({ config });
    const { docs } = await payload.find({
      collection: "stacks",
      ...RELATION_QUERY,
      sort: "_order",
      limit: 0,
    });
    return docs;
  },
  ["stacks"],
  { tags: [CACHE_TAGS.stacks] },
);

/** All stacks, or [] if they can't be read: the page then shows its empty state instead of a 500. */
export const getStacks = async () => {
  try {
    return await getCachedStacks();
  } catch (err) {
    console.error("Could not read stacks, showing the empty state:", err);
    return [];
  }
};

export const getWorkExperiences = unstable_cache(
  async () => {
    const payload = await getPayload({ config });
    const { docs } = await payload.find({
      collection: "work-experiences",
      ...RELATION_QUERY,
      sort: "-yearStart",
      limit: 0,
    });
    return docs;
  },
  ["work-experiences"],
  { tags: [CACHE_TAGS.workExperiences] },
);

const getCachedProfile = unstable_cache(
  async () => {
    const payload = await getPayload({ config });
    return payload.findGlobal({ slug: "profile", ...RELATION_QUERY });
  },
  ["profile"],
  { tags: [CACHE_TAGS.profile] },
);

/**
 * The Profile global, or null if it can't be read. Vercel previews use the production DB
 * without running migrations, so a new column may not exist yet: the hero then shows its
 * defaults instead of failing the build. Errors are not cached, so the next request retries.
 */
export const getProfile = async () => {
  try {
    return await getCachedProfile();
  } catch (err) {
    console.error("Could not read the Profile global, using hero defaults:", err);
    return null;
  }
};
