import type { CollectionConfig } from "payload";
import { CACHE_TAGS } from "@/libs/cache-tags";
import { revalidateCollection } from "@/libs/revalidate";
import { preventDeleteIfReferenced } from "./hooks/preventDeleteIfReferenced";

/**
 * Storage for the Resume global's PDF (a Payload global can't hold a file itself).
 * Hidden from the admin nav: upload through Globals → Profile (Resume tab), which keeps only one file.
 * Files live in their own bucket (`S3_RESUME_BUCKET`, see payload.config.ts).
 */
export const Resumes: CollectionConfig = {
  slug: "resumes",
  labels: { singular: "Resume file", plural: "Resume files" },
  upload: {
    mimeTypes: ["application/pdf"],
  },
  admin: {
    hidden: true,
  },
  hooks: {
    ...revalidateCollection([CACHE_TAGS.profile]),
    beforeDelete: [
      preventDeleteIfReferenced([{ global: "profile", field: "file", label: "the Profile global" }]),
    ],
  },
  access: {
    read: () => true,
  },
  fields: [],
};
