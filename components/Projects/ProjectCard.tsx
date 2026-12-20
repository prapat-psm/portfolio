"use client";

import { useState } from "react";
import { Project } from "@/payload-types";
import { motion } from "motion/react";
import Image from "next/image";
import { LAYER_LABELS } from "@/libs/project-layers";

interface ProjectCardProps {
  project: Project;
  /** Position in the list: the first row (0-2) is above the fold and loads eagerly. */
  index?: number;
  /** Called with the title button, so the dialog can return focus to it on close. */
  onOpen?: (opener: HTMLButtonElement) => void;
  /** Passed by AnimatePresence mode="popLayout" so exiting cards leave the grid flow at once. */
  ref?: React.Ref<HTMLElement>;
}

type CoverState = "loading" | "loaded" | "error";

const ABOVE_THE_FOLD = 3;

export const ProjectCard = ({
  project,
  index = ABOVE_THE_FOLD,
  onOpen,
  ref,
}: ProjectCardProps) => {
  const eager = index < ABOVE_THE_FOLD;
  const [cover, setCover] = useState<CoverState>("loading");
  const media = typeof project.featuredImage === "object" ? project.featuredImage : null;
  const imageUrl = media?.url ?? null;
  const imageAlt = media?.alt || project.title;
  const techStack = (project.techStack ?? []).filter((t) => typeof t === "object");

  return (
    // The card is an article; only the title is the button. Its ::after covers the
    // whole card so the full card stays clickable without block content in a <button>.
    <motion.article
      ref={ref}
      layout="position"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, transition: { duration: 0.15 } }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="group flex flex-col gap-4 w-full relative has-[:focus-visible]:outline-4 has-[:focus-visible]:outline-offset-8 has-[:focus-visible]:outline-primary">
      <div className="aspect-video bg-surface-variant/20 pixel-card overflow-hidden relative group-hover:shadow-[0px_4px_var(--color-primary-dim),0px_-4px_var(--color-primary-dim),4px_0px_var(--color-primary-dim),-4px_0px_var(--color-primary-dim)] transition-all duration-300">
        {imageUrl && cover !== "error" && (
          <Image
            src={imageUrl}
            alt={imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            loading={eager ? "eager" : "lazy"}
            fetchPriority={eager ? "high" : undefined}
            onLoad={() => setCover("loaded")}
            onError={() => setCover("error")}
            className={`object-cover transition-all duration-300 ${
              cover === "loading" ? "scale-105 blur-xs opacity-0" : "scale-100 blur-0 opacity-100"
            }`}
          />
        )}
        {imageUrl && cover === "loading" && (
          <div className="absolute inset-0 bg-surface-variant/40 flex flex-col items-center justify-center gap-3 z-10">
            {/* Retro 8-bit Block Loader */}
            <div className="flex gap-1.5">
              <span className="w-3 h-3 bg-primary animate-[pulse_0.8s_infinite_0s] inline-block" />
              <span className="w-3 h-3 bg-secondary animate-[pulse_0.8s_infinite_0.2s] inline-block" />
              <span className="w-3 h-3 bg-tertiary animate-[pulse_0.8s_infinite_0.4s] inline-block" />
            </div>
            <span className="text-[10px] font-press-start-2p text-on-surface-variant tracking-wider animate-pulse">
              LOADING...
            </span>
          </div>
        )}
        {(!imageUrl || cover === "error") && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-[10px] font-press-start-2p text-on-surface-variant tracking-wider">
              NO IMAGE
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-3 pr-5">
        <h3 className="text-2xl group-hover:text-primary transition-colors font-semibold overflow-hidden">
          <button
            type="button"
            onClick={(e) => onOpen?.(e.currentTarget)}
            className="text-left cursor-pointer outline-none after:absolute after:inset-0 after:z-20 after:content-['']">
            {project.title}
          </button>
        </h3>

        {!!project.layers?.length && (
          <ul aria-label="Stack layers" className="flex flex-wrap gap-2 p-0.5">
            {project.layers.map((layer) => (
              <li key={layer} className="pixel-tag text-secondary">
                {LAYER_LABELS[layer]}
              </li>
            ))}
          </ul>
        )}

        <p className="text-md text-on-surface-variant line-clamp-3">{project.shortDescription}</p>

        {techStack.length > 0 && (
          <ul aria-label="Tech stack" className="flex flex-wrap gap-2">
            {techStack.map((t) => (
              <li key={t.id} className="pixel-tag px-3 pt-1 pb-1.5">
                {t.name}
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.article>
  );
};
