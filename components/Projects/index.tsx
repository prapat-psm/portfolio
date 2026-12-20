import { getProjects } from "@/libs/data";
import { SectionHeader } from "../SectionHeader";
import { ProjectList } from "./ProjectList";

const Projects = async ({ ...restProps }: React.ComponentProps<"section">) => {
  const projects = await getProjects();

  return (
    <section
      id="projects"
      className="c-section bg-surface-container text-on-surface"
      {...restProps}>
      <div className="c-container space-y-10">
        <SectionHeader
          title="Projects"
          description="A showcase of recent digital experiences and technical solutions crafted to solve complex problems with elegant architecture."
          variants="secondary"
          as="h1"
        />

        {projects.length > 0 ? (
          <ProjectList initialProjects={projects} />
        ) : (
          <p className="pixel-card mx-auto max-w-xl p-6 text-center text-on-surface-variant">
            No projects to show yet. Please check back soon.
          </p>
        )}
      </div>
    </section>
  );
};

export { Projects };
