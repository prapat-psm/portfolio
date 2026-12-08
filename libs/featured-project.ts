import { PROJECT_LAYERS, type ProjectLayer } from "./project-layers";

export type FeaturedProject = {
  title: string;
  slug: string;
  summary: string | null;
  layers: ProjectLayer[];
};

const isLayer = (value: unknown): value is ProjectLayer =>
  (PROJECT_LAYERS as readonly unknown[]).includes(value);

/**
 * The Profile's featured project as read with RELATION_QUERY, or null when it is unset,
 * deleted (id only / null) or has no slug to link to.
 */
export const getFeaturedProject = (value: unknown): FeaturedProject | null => {
  if (!value || typeof value !== "object") return null;
  const p = value as { title?: unknown; slug?: unknown; shortDescription?: unknown; layers?: unknown };
  if (typeof p.title !== "string" || typeof p.slug !== "string" || !p.slug) return null;

  const summary = typeof p.shortDescription === "string" ? p.shortDescription.trim() : "";
  return {
    title: p.title,
    slug: p.slug,
    summary: summary || null,
    layers: Array.isArray(p.layers) ? p.layers.filter(isLayer) : [],
  };
};
