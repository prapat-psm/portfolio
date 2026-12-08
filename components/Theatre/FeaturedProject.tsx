import { SmartLink } from "@/components/SmartLink";
import type { FeaturedProject as FeaturedProjectData } from "@/libs/featured-project";
import { LAYER_LABELS } from "@/libs/project-layers";

/** Small pixel card in the hero that opens the featured project's dialog on /projects. */
export const FeaturedProject = ({ project }: { project: FeaturedProjectData }) => (
  <SmartLink
    href={`/projects?open=${encodeURIComponent(project.slug)}`}
    className="pixel-card block max-w-xl p-4 space-y-3 bg-surface-container/80 hover:text-primary transition-colors">
    <p className="text-xs uppercase text-secondary font-press-start-2p">Featured full stack project</p>
    <p className="text-xl text-on-background">{project.title} →</p>
    {project.summary && <p className="text-sm text-on-surface-variant line-clamp-2">{project.summary}</p>}
    {project.layers.length > 0 && (
      <ul aria-label="Stack layers" className="flex flex-wrap gap-2 p-0.5">
        {project.layers.map((layer) => (
          <li key={layer} className="pixel-tag text-on-surface-variant">
            {LAYER_LABELS[layer]}
          </li>
        ))}
      </ul>
    )}
  </SmartLink>
);
