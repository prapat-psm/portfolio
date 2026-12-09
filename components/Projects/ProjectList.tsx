"use client";

import { useState, useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ProjectCard } from "./ProjectCard";
import { ProjectDialog } from "./ProjectDialog";
import { Plus } from "lucide-react";
import { Project } from "@/payload-types";
import { availableFilters, filterProjects, type LayerFilter as Filter } from "@/libs/project-layers";
import { LayerFilter } from "./LayerFilter";

const subscribeNever = () => () => {};
const getOpenSlug = () => new URLSearchParams(window.location.search).get("open");

interface ProjectListProps {
  initialProjects: Project[];
  isHomePage?: boolean;
}

export const ProjectList = ({
  initialProjects,
  isHomePage = false,
}: ProjectListProps) => {
  // Use a smaller number initially for isHomePage to demonstrate load more
  const initialShowCount = isHomePage ? 6 : 9;
  const [visible, setVisible] = useState(initialShowCount);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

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
    setVisible((prev) => prev + 3);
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
              onOpen={() => setSelectedProject(project)}
            />
          ))}
        </AnimatePresence>
      </div>

      {visible < projects.length && (
        <div className="flex justify-center mt-20">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleLoadMore}
            className="group flex flex-col items-center gap-4 focus:outline-hidden"
          >
            <div className="w-16 h-16 rounded-full border border-outline/20 flex items-center justify-center group-hover:border-primary group-hover:bg-primary/5 transition-all duration-300">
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
        onOpenChange={(open: boolean) => {
          if (open) return;
          setSelectedProject(null);
          setLinkDismissed(true);
        }}
      />
    </div>
  );
};
