import type { GlobalConfig } from "payload";
import { CACHE_TAGS } from "@/libs/cache-tags";
import { revalidateCollection } from "@/libs/revalidate";
import { keepOnlyCurrentResume } from "./hooks/keepOnlyCurrentResume";

/** The one resume PDF that the home page "Resume" button downloads. */
export const Resume: GlobalConfig = {
  slug: "resume",
  label: "Resume",
  admin: {
    description: "อัปโหลด Resume (PDF) ได้ 1 ไฟล์ ไฟล์ใหม่จะแทนที่ไฟล์เดิม และปุ่ม Resume บนหน้าแรกจะดาวน์โหลดไฟล์นี้",
  },
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [keepOnlyCurrentResume, ...revalidateCollection([CACHE_TAGS.resume]).afterChange],
  },
  fields: [
    {
      name: "file",
      type: "upload",
      relationTo: "resumes",
      required: true,
      label: "Resume (PDF)",
    },
  ],
};
