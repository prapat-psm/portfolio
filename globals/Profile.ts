import type { GlobalConfig } from "payload";
import { CACHE_TAGS } from "@/libs/cache-tags";
import { DEFAULT_HERO } from "@/libs/profile";
import { revalidateCollection } from "@/libs/revalidate";
import { keepOnlyCurrentResume } from "./hooks/keepOnlyCurrentResume";

/** Home hero content and the resume PDF. Empty fields fall back to DEFAULT_HERO on the site. */
export const Profile: GlobalConfig = {
  slug: "profile",
  label: "Profile",
  admin: {
    description: "ข้อมูลส่วน Hero บนหน้าแรก และไฟล์ Resume ช่องที่เว้นว่างจะใช้ข้อความเดิมของเว็บแทน",
  },
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [keepOnlyCurrentResume, ...revalidateCollection([CACHE_TAGS.profile]).afterChange],
  },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Hero",
          fields: [
            {
              type: "row",
              fields: [
                {
                  name: "badge",
                  type: "text",
                  label: "Career badge",
                  defaultValue: DEFAULT_HERO.badge,
                  admin: { width: "70%", description: "เช่น Senior Full Stack Developer" },
                },
                {
                  name: "openToWork",
                  type: "checkbox",
                  label: "Open to work (green dot)",
                  defaultValue: true,
                  admin: { width: "30%" },
                },
              ],
            },
            {
              name: "name",
              type: "text",
              label: "Name",
              defaultValue: DEFAULT_HERO.name,
              admin: { description: "แสดงหลัง I'm" },
            },
            {
              name: "description",
              type: "textarea",
              label: "Description",
              defaultValue: DEFAULT_HERO.description,
            },
            {
              name: "stack",
              type: "array",
              label: "Tech highlights",
              labels: { singular: "Tech", plural: "Tech" },
              maxRows: 8,
              admin: {
                description: "ชิปใต้ description ใส่ให้ครบทั้ง frontend, backend, database, infra",
                initCollapsed: true,
              },
              fields: [{ name: "name", type: "text", required: true }],
            },
            {
              name: "stats",
              type: "array",
              label: "Highlight stats",
              labels: { singular: "Stat", plural: "Stats" },
              maxRows: 4,
              admin: {
                description: "ตัวเลขเด่น เช่น 10+ / Years experience ถ้าว่างจะไม่แสดง",
                initCollapsed: true,
              },
              fields: [
                {
                  type: "row",
                  fields: [
                    { name: "value", type: "text", required: true, admin: { width: "30%" } },
                    { name: "label", type: "text", required: true, admin: { width: "70%" } },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: "Resume",
          fields: [
            {
              name: "file",
              type: "upload",
              relationTo: "resumes",
              label: "Resume (PDF)",
              admin: {
                description: "อัปโหลดได้ 1 ไฟล์ ไฟล์ใหม่จะแทนที่ไฟล์เดิม และปุ่ม Resume บนหน้าแรกจะดาวน์โหลดไฟล์นี้",
              },
            },
          ],
        },
      ],
    },
  ],
};
