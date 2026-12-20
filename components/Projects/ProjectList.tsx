"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ProjectCard } from "./ProjectCard";
import { ProjectDialog } from "./ProjectDialog";
import { Plus } from "lucide-react";
import { Project } from "@/payload-types";
import { availableFilters, filterProjects, type LayerFilter as Filter } from "@/libs/project-layers";
import { LayerFilter } from "./LayerFilter";

const subscribeNever = () => () => {};
const getOpenSlug = () => new URLSearchParams(window.location.search).get("open");

/** Drop `?open=` so a reload or a shared URL doesn't reopen a dialog the visitor closed. */
const clearOpenParam = () => {
  const url = new URL(window.location.href);
  if (!url.searchParams.has("open")) return;
  url.searchParams.delete("open");
  window.history.replaceState(window.history.state, "", url);
};

interface ProjectListProps {
  initialProjects: Project[];
}

const PAGE_SIZE = 9;
const LOAD_MORE_STEP = 3;

export const ProjectList = ({ initialProjects }: ProjectListProps) => {
  const initialShowCount = PAGE_SIZE;
  const [visible, setVisible] = useState(initialShowCount);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  const [filter, setFilter] = useState<Filter>("all");

  // `/projects?open=<slug>` (from the hero's featured card) opens that project's dialog.
  // Read on the client only (server snapshot is null) so the page stays static.
  const openSlug = useSyncExternalStore(subscribeNever, getOpenSlug, () => null);
  const [linkDismissed, setLinkDismissed] = useState(false);
  const linkedProject =
    !linkDismissed && openSlug ? (initialProjects.find((p) => p.slug === openSlug) ?? null) : null;
  const dialogProject = selectedProject ?? linkedProject;
  const filters = availableFilters(initialProjects);

  const projects = filterProjects(initialProjects, filter);
  const visibleProjects = projects.slice(0, visible);

  const handleFilter = (next: Filter) => {
    setFilter(next);
    setVisible(initialShowCount);
  };

  const handleLoadMore = () => {
    setVisible((prev) => prev + LOAD_MORE_STEP);
  };

  return (
    <div className="flex flex-col">
      {filters.length > 2 && (
        <LayerFilter filters={filters} value={filter} onChange={handleFilter} />
      )}
      <div
        className="py-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {visibleProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onOpen={(opener) => {
                openerRef.current = opener;
                setSelectedProject(project);
              }}
            />
          ))}
        </AnimatePresence>
      </div>

      <p role="status" className="sr-only">
        Showing {visibleProjects.length} of {projects.length} projects
      </p>

      {visible < projects.length && (
        <div className="flex justify-center mt-20">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleLoadMore}
            className="group flex flex-col items-center gap-4 p-2 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <div className="w-16 h-16 pixel-card flex items-center justify-center group-hover:bg-primary/10 transition-colors duration-300">
              <Plus className="text-on-surface-variant group-hover:text-primary transition-all group-hover:rotate-90 duration-500" />
            </div>
            <span className="label-md uppercase font-black tracking-widest text-on-surface-variant group-hover:text-primary transition-colors">
              Load More Projects
            </span>
          </motion.button>
        </div>
      )}

      {/* Shared Dialog for all projects in this list */}
      <ProjectDialog
        project={dialogProject}
        returnFocusRef={openerRef}
        onOpenChange={(open: boolean) => {
          if (open) return;
          setSelectedProject(null);
          setLinkDismissed(true);
          clearOpenParam();
        }}
      />
    </div>
  );
};
