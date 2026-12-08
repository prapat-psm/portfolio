"use client";

import { motion, type Variants } from "motion/react";
import { Button } from "@/components/Button";
import { usePreload } from "@/components/Preload/PreloadProvider";
import { Download } from "../Icons/Download";
import { SmartLink } from "@/components/SmartLink";
import { SocialLinks } from "@/components/SocialLinks";
import type { HeroContent } from "@/libs/profile";
import type { FeaturedProject as FeaturedProjectData } from "@/libs/featured-project";
import { FeaturedProject } from "./FeaturedProject";
import type { ResumeLink } from "@/libs/resume";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

type InformationProps = {
  hero: HeroContent;
  resume: ResumeLink;
  featured?: FeaturedProjectData | null;
};

const Information = ({ hero, resume, featured = null }: InformationProps) => {
  const { isPreloadFinished } = usePreload();

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate={isPreloadFinished ? "visible" : "hidden"}
      className="relative z-10 flex flex-col gap-10">
      <div className="space-y-6">
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap items-center gap-2">
          <p
            className="flex items-center gap-2 pixel-tag bg-surface-variant"
            data-open-to-work={hero.openToWork}>
            {hero.openToWork && (
              <span
                className="size-2 animate-pulse bg-green-500"
                aria-label="Open to work"
                role="img"
              />
            )}
            <span className="text-sm pb-0.5 text-primary font-bold">
              {hero.badge}
            </span>
          </p>
          {hero.availabilityNote && (
            <p className="text-xs text-on-surface-variant">{hero.availabilityNote}</p>
          )}
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-3xl md:text-4xl font-semibold text-on-background font-press-start-2p flex gap-x-4 uppercase pt-2">
          <span>I&apos;m</span>
          <span className="text-gradient tracking-widest">{hero.name}</span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-lg text-on-surface-variant whitespace-pre-line">
          {hero.description}
        </motion.p>

        <motion.ul
          variants={itemVariants}
          aria-label="Tech highlights"
          className="flex flex-wrap gap-3 p-0.5">
          {hero.stack.map((tech) => (
            <li key={tech} className="pixel-tag text-on-surface-variant">
              {tech}
            </li>
          ))}
        </motion.ul>

        {hero.stats.length > 0 && (
          <motion.dl
            variants={itemVariants}
            data-testid="hero-stats"
            className="flex flex-wrap gap-x-8 gap-y-4 pt-2">
            {hero.stats.map((stat) => (
              <div key={`${stat.value}-${stat.label}`} className="flex flex-col-reverse gap-2">
                <dt className="text-xs uppercase text-on-surface-variant">{stat.label}</dt>
                <dd className="text-xl font-press-start-2p text-primary">{stat.value}</dd>
              </div>
            ))}
          </motion.dl>
        )}
      </div>

      {featured && (
        <motion.div variants={itemVariants} className="p-1">
          <FeaturedProject project={featured} />
        </motion.div>
      )}

      <motion.div
        variants={itemVariants}
        className="flex flex-wrap p-1.5 gap-5">
        <Button href="/projects" variants="primary-dim">
          View Projects
        </Button>
        <SmartLink href={hero.cta.href} className="btn-pixel btn-pixel--outline">
          {hero.cta.label}
        </SmartLink>

        {/* Plain <a>: next/link would prefetch the PDF. Payload serves the file from this
            origin, so `download` saves it instead of opening it. */}
        <a
          href={resume.url}
          download={resume.filename ?? true}
          target="_blank"
          rel="noopener noreferrer"
          className="flex px-1 items-center gap-1 text-on-surface-variant underline cursor-pointer hover:no-underline">
          <Download className="size-5" />
          <span>Resume (Updated {resume.year})</span>
        </a>

        <SocialLinks socials={hero.socials} />
      </motion.div>
    </motion.div>
  );
};

export { Information };
