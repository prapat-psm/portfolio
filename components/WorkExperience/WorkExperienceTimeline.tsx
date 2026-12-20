import type { WorkExperience } from "@/payload-types";
import { SectionHeader } from "../SectionHeader";
import { WorkExperienceItem } from "./WorkExperienceItem";

type WorkExperienceTimelineProps = {
  experiences: WorkExperience[];
};

export const WorkExperienceTimeline = ({ experiences }: WorkExperienceTimelineProps) => (
  <section id="experiences" className="c-section">
    <div className="c-container space-y-12">
      <SectionHeader
        as="h1"
        title="Work Experiences"
        description="A timeline of my professional journey, building scalable systems and crafting digital experiences across various industries."
      />

      {experiences.length === 0 ? (
        <p role="status" className="pixel-card p-6 text-center text-on-surface-variant">
          No work experience to show yet. Please check back soon.
        </p>
      ) : (
        <ol className="relative border-l-2 border-outline-variant/30 ml-2 md:ml-5 pl-6 md:pl-10 space-y-12">
          {experiences.map((exp) => (
            <WorkExperienceItem key={exp.id} experience={exp} />
          ))}
        </ol>
      )}
    </div>
  </section>
);
