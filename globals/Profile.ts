import type { GlobalConfig } from "payload";
import { CACHE_TAGS } from "@/libs/cache-tags";
import { DEFAULT_HERO, SOCIAL_LABELS, SOCIAL_PLATFORMS } from "@/libs/profile";
import { revalidateCollection } from "@/libs/revalidate";
import { validateLinkHref } from "@/libs/validators";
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
              name: "availabilityNote",
              type: "text",
              label: "Availability note",
              admin: {
                description: "ข้อความสั้นข้าง badge เช่น Open to full stack roles · Remote / Bangkok ถ้าว่างจะไม่แสดง",
              },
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
              name: "cta",
              type: "group",
              label: "Second button (CTA)",
              admin: { description: "ปุ่มข้าง View Projects ถ้าว่างจะเป็น Contact → /contact" },
              fields: [
                {
                  type: "row",
                  fields: [
                    { name: "label", type: "text", admin: { width: "40%", placeholder: "Contact" } },
                    {
                      name: "href",
                      type: "text",
                      validate: validateLinkHref,
                      admin: { width: "60%", placeholder: "/contact หรือ https://..." },
                    },
                  ],
                },
              ],
            },
            {
              name: "featuredProject",
              type: "relationship",
              relationTo: "projects",
              label: "Featured full stack project",
              admin: { description: "การ์ดโปรเจคเด่นบน Hero ควรเลือกโปรเจคที่มีทั้ง frontend และ backend" },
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
          label: "Links",
          fields: [
            {
              name: "socials",
              type: "array",
              label: "Social links",
              labels: { singular: "Link", plural: "Links" },
              maxRows: 5,
              admin: { description: "แสดงบน Hero, footer และใน SEO (sameAs)" },
              fields: [
                {
                  type: "row",
                  fields: [
                    {
                      name: "platform",
                      type: "select",
                      required: true,
                      options: SOCIAL_PLATFORMS.map((value) => ({ value, label: SOCIAL_LABELS[value] })),
                      admin: { width: "30%" },
                    },
                    {
                      name: "url",
                      type: "text",
                      required: true,
                      validate: validateLinkHref,
                      admin: { width: "70%", placeholder: "https://github.com/... หรือ mailto:..." },
                    },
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
