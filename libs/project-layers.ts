/** Parts of the stack a project covers. Order is the display order. */
export const PROJECT_LAYERS = ["frontend", "backend", "database", "infra", "testing"] as const;

export type ProjectLayer = (typeof PROJECT_LAYERS)[number];

export const LAYER_LABELS: Record<ProjectLayer, string> = {
  frontend: "Frontend",
  backend: "Backend / API",
  database: "Database",
  infra: "Infra / DevOps",
  testing: "Testing",
};

export type LayerFilter = "all" | "fullstack" | ProjectLayer;

export const FILTER_LABELS: Record<LayerFilter, string> = {
  all: "All",
  fullstack: "Full stack",
  ...LAYER_LABELS,
};

type Layered = { layers?: readonly ProjectLayer[] | null };

/** Full stack = frontend plus a server side layer (backend or database). */
export const isFullStack = (layers?: readonly ProjectLayer[] | null): boolean =>
  !!layers?.includes("frontend") && (layers.includes("backend") || layers.includes("database"));

const matches = (project: Layered, filter: LayerFilter): boolean => {
  if (filter === "all") return true;
  if (filter === "fullstack") return isFullStack(project.layers);
  return !!project.layers?.includes(filter);
};

export const filterProjects = <T extends Layered>(projects: T[], filter: LayerFilter): T[] =>
  projects.filter((p) => matches(p, filter));

/** Filters that match at least one project, in display order ("all" always first). */
export const availableFilters = (projects: Layered[]): LayerFilter[] =>
  (["all", "fullstack", ...PROJECT_LAYERS] as LayerFilter[]).filter(
    (f) => f === "all" || projects.some((p) => matches(p, f)),
  );
