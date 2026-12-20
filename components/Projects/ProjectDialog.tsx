"use client";

import * as Dialog from "@radix-ui/react-dialog";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "motion/react";
import { Close } from "../Icons";
import { Project } from "@/payload-types";

const ProjectDetailContent = dynamic(() => import("./ProjectDetailContent"), {
  ssr: false,
  loading: () => <ProjectDetailSkeleton />,
});

interface ProjectDialogProps {
  project: Project | null;
  onOpenChange: (open: boolean) => void;
  /** Element to focus when the dialog closes (the card that opened it). */
  returnFocusRef?: React.RefObject<HTMLElement | null>;
}

export const ProjectDialog = ({
  project,
  onOpenChange,
  returnFocusRef,
}: ProjectDialogProps) => {
  const isOpen = !!project;

  return (
    <Dialog.Root open={isOpen} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {isOpen && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay className="fixed inset-0 backdrop-blur-md z-50" />
            {/* Clicks pass through this wrapper to the overlay, so a backdrop click closes the dialog. */}
            <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center p-4">
              <Dialog.Content
                asChild
                onCloseAutoFocus={(e) => {
                  const opener = returnFocusRef?.current;
                  if (!opener?.isConnected) return;
                  e.preventDefault();
                  opener.focus();
                }}>
                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                  transition={{ type: "spring", damping: 25, stiffness: 300 }}
                  className="pointer-events-auto pixel-card bg-surface-container-low relative mx-auto max-w-4xl w-full max-h-[90svh] overflow-hidden flex flex-col">
                  <Dialog.Title className="sr-only">{project?.title}</Dialog.Title>
                  <Dialog.Description className="sr-only">
                    {project?.shortDescription || "Project details"}
                  </Dialog.Description>
                  <Dialog.Close className="pixel-tag absolute top-5 right-5 z-50 bg-surface-bright/70 hover:bg-surface-bright transition-colors size-10 p-0 flex items-center justify-center text-on-background focus-visible:outline-4 focus-visible:outline-primary">
                    <Close className="size-5" aria-hidden />
                    <span className="sr-only">Close</span>
                  </Dialog.Close>

                  <div className="flex-1 overflow-y-auto custom-scrollbar">
                    {project && <ProjectDetailContent project={project} />}
                  </div>
                </motion.div>
              </Dialog.Content>
            </div>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
};

const ProjectDetailSkeleton = () => (
  <div className="flex flex-col gap-10 p-10 animate-pulse">
    <div className="aspect-video bg-surface-variant/40" />
    <div className="flex flex-col gap-5">
      <div className="h-12 w-2/3 bg-surface-variant/40" />
      <div className="flex gap-2">
        <div className="h-6 w-20 bg-surface-variant/40" />
        <div className="h-6 w-24 bg-surface-variant/40" />
        <div className="h-6 w-16 bg-surface-variant/40" />
      </div>
      <div className="space-y-4 pt-5">
        <div className="h-4 w-full bg-surface-variant/40" />
        <div className="h-4 w-full bg-surface-variant/40" />
        <div className="h-4 w-4/5 bg-surface-variant/40" />
      </div>
    </div>
  </div>
);
