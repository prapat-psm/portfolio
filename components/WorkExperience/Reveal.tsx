"use client";

import { motion } from "motion/react";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Slide in from the left as well as fading in. */
  slide?: boolean;
};

/** Fades (and slides) its children in once they scroll into view. */
export const Reveal = ({ children, className, slide = false }: RevealProps) => (
  <motion.div
    initial={{ opacity: 0, x: slide ? -20 : 0 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, margin: slide ? "-100px" : "0px" }}
    transition={{ duration: 0.5, ease: "easeOut" }}
    className={className}>
    {children}
  </motion.div>
);
