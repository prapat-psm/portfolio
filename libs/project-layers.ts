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
