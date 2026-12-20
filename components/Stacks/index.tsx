import { getStacks } from "@/libs/data";
import { SectionHeader } from "../SectionHeader";
import { ListStacks } from "./ListStacks";

const Stacks = async ({ ...restProps }: React.ComponentProps<"section">) => {
  const stacks = await getStacks();

  return (
    <section id="stacks" className="c-section" {...restProps}>
      <div className="c-container space-y-10">
        <SectionHeader
          as="h1"
          title="Tech Stacks"
          description="Decade of experience optimizing for the edge, ensuring every millisecond of latency is reclaimed and every animation serves a purpose."
        />

        {stacks.length > 0 ? (
          <ListStacks stacks={stacks} />
        ) : (
          <p role="status" className="pixel-card p-8 text-center text-on-surface-variant">
            Stacks are loading their next save file. Check back soon.
          </p>
        )}
      </div>
    </section>
  );
};

export { Stacks };
