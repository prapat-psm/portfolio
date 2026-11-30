import type { CollectionConfig } from "payload";
import { CACHE_TAGS } from "@/libs/cache-tags";
import { revalidateCollection } from "@/libs/revalidate";
import { preventDeleteIfReferenced } from "./hooks/preventDeleteIfReferenced";

/** Resume PDFs. Stored in their own bucket (`S3_RESUME_BUCKET`, see payload.config.ts). */
export const Resumes: CollectionConfig = {
  slug: "resumes",
  labels: { singular: "Resume", plural: "Resumes" },
  upload: {
    mimeTypes: ["application/pdf"],
  },
  admin: {
    description: "ไฟล์ Resume (PDF) แล้วเลือกใช้ที่ Globals → Profile",
  },
  hooks: {
    ...revalidateCollection([CACHE_TAGS.profile]),
    beforeDelete: [
      preventDeleteIfReferenced([{ global: "profile", field: "resume", label: "Profile as resume" }]),
    ],
  },
  access: {
    read: () => true,
  },
  fields: [],
};
