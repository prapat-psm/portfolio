import { cn } from "@/libs/cn";
import { formatWorkPeriod } from "@/libs/work-period";
import type { WorkExperience } from "@/payload-types";
import { RichText } from "../RichText";
import { Reveal } from "./Reveal";

type WorkExperienceItemProps = {
  experience: WorkExperience;
};

export const WorkExperienceItem = ({ experience }: WorkExperienceItemProps) => {
  const { start, end } = formatWorkPeriod(experience);
  const skills = experience.skills ?? [];

  return (
    <li className="relative group">
      {/* Dot on the timeline */}
      <Reveal
        className={cn(
          "absolute -left-[calc(2rem+1px)] md:-left-[calc(3rem+1px)] top-8 size-4 z-10 bg-surface border-2 transition-colors",
          experience.isCurrent
            ? "border-primary shadow-neon"
            : "border-outline-variant group-hover:border-primary-dim",
        )}>
        {experience.isCurrent && (
          <span
            aria-hidden="true"
            className="absolute inset-0 motion-safe:animate-ping bg-primary/40 -z-1"
          />
        )}
      </Reveal>

      <Reveal
        slide
        className="p-5 md:p-8 pixel-card transition-all motion-safe:hover:-translate-y-1">
        <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 mb-4">
          <div className="min-w-0 space-y-2">
            <h2 className="text-base sm:text-xl md:text-2xl font-bold text-on-background font-press-start-2p break-words group-hover:text-primary transition-colors">
              {experience.role}
            </h2>
            <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1 font-semibold">
              <span className="text-sm sm:text-lg font-bold font-press-start-2p break-words">
                {experience.companyName}
              </span>
              {experience.location && (
                // Keep the bullet with the location so it never dangles at a line end.
                <span className="inline-flex items-baseline gap-2 text-on-surface-variant font-medium text-sm">
                  <span aria-hidden="true" className="text-outline text-xs">
                    •
                  </span>
                  {experience.location}
                </span>
              )}
            </p>
          </div>
          <p
            className={cn(
              "shrink-0 self-start px-3 py-1 border font-bold md:whitespace-nowrap",
              experience.isCurrent
                ? "border-primary text-primary"
                : "border-outline-variant text-on-surface-variant",
            )}>
            {start.label && (
              <>
                <time dateTime={start.dateTime} className="whitespace-nowrap">
                  {start.label}
                </time>
                {" — "}
              </>
            )}
            {end ? (
              <time dateTime={end.dateTime} className="whitespace-nowrap">
                {end.label}
              </time>
            ) : (
              "Present"
            )}
          </p>
        </div>

        {experience.description && (
          <div className="mb-6">
            <RichText data={experience.description} />
          </div>
        )}

        {skills.length > 0 && (
          <ul className="flex flex-wrap gap-2" aria-label={`Skills used at ${experience.companyName}`}>
            {skills.map((skill) => (
              <li key={typeof skill === "object" ? skill.id : skill} className="pixel-tag">
                {typeof skill === "object" ? skill.name : skill}
              </li>
            ))}
          </ul>
        )}

        {/* Small decorative pixels */}
        <span aria-hidden="true" className="hidden md:block absolute -right-2 top-2 w-1 h-3 bg-primary/20" />
        <span aria-hidden="true" className="hidden md:block absolute right-2 -top-2 w-3 h-1 bg-primary/20" />
      </Reveal>
    </li>
  );
};
