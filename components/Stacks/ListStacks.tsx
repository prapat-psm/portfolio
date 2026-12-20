"use client";

import type { ComponentType, SVGProps } from "react";
import { motion } from "motion/react";
import type { Skill, Stack } from "@/payload-types";
import { cn } from "@/libs/cn";
import { Bracket, Database, Terminal, Blocks, Sparkles, Zap, Tournament } from "../Icons";

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

/** Every icon option of the Stacks collection; a new option fails type-check until it is mapped. */
const STACK_ICONS: Record<Stack["icon"], IconComponent> = {
  bracket: Bracket,
  database: Database,
  terminal: Terminal,
  blocks: Blocks,
  sparkles: Sparkles,
  zap: Zap,
  tournament: Tournament,
};

/** Cards past this index enter together, so a long list doesn't wait seconds for its last card. */
const MAX_STAGGER_INDEX = 5;
const STAGGER_SECONDS = 0.08;

/** Skills come back as ids when a relation isn't populated; only populated ones can be shown. */
const populatedSkills = (skills: Stack["skills"]): Skill[] =>
  (skills ?? []).filter((skill): skill is Skill => typeof skill === "object");

const ListStacks = ({ stacks }: { stacks: Stack[] }) => (
  <ul role="list" className="py-2 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
    {stacks.map((stack, idx) => {
      const Icon = STACK_ICONS[stack.icon];
      const skills = populatedSkills(stack.skills);

      return (
        <motion.li
          key={stack.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{
            opacity: 1,
            y: 0,
            transition: { delay: Math.min(idx, MAX_STAGGER_INDEX) * STAGGER_SECONDS },
          }}
          // Own transition so the hover lift isn't held back by the entrance stagger delay.
          whileHover={{ y: -8, transition: { duration: 0.2, ease: "easeOut" } }}
          viewport={{ once: true }}
          className="pixel-card p-6 md:p-8 group flex flex-col h-full space-y-5">
          <div
            className={cn(
              "size-12 flex items-center justify-center group-hover:scale-110 transition-transform",
              stack.color,
            )}>
            {Icon && <Icon aria-hidden="true" focusable="false" />}
          </div>
          <h3 className="font-pixelify-sans text-2xl font-bold">{stack.title}</h3>
          {skills.length > 0 && (
            <ul role="list" className="flex flex-wrap gap-2" aria-label={`${stack.title} skills`}>
              {skills.map((skill) => (
                <li key={skill.id} className="pixel-tag">
                  {skill.name}
                </li>
              ))}
            </ul>
          )}
        </motion.li>
      );
    })}
  </ul>
);

export { ListStacks };
