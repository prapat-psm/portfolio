import { CACHE_TAGS } from "@/libs/cache-tags";
import { revalidateCollection } from "@/libs/revalidate";
import { validateHttpUrl } from "@/libs/validators";
import { LAYER_LABELS, PROJECT_LAYERS } from "@/libs/project-layers";
import { CollectionConfig, FieldHook } from "payload";
import { preventDeleteIfReferenced } from "./hooks/preventDeleteIfReferenced";

const format = (val: string): string =>
  val
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "")
    .replace(/-{2,}/g, "-")
    .replace(/^-+|-+$/g, "")
    .toLowerCase();

/** Formats a typed slug; an empty slug is built from the title (Thai-only titles stay empty, so `required` asks for one). */
export const formatSlug: FieldHook = ({ operation, value, originalDoc, data }) => {
  if (typeof value === "string" && value.trim() !== "") {
    return format(value);
  }

  // An update that doesn't send `slug` (e.g. a REST PATCH) keeps the saved one.
  if (operation === "update" && value === undefined && originalDoc?.slug) {
    return originalDoc.slug;
  }

  if (operation === "create" || operation === "update") {
    const title = data?.title || originalDoc?.title;

    if (title && typeof title === "string") {
      return format(title);
    }
  }

  return value;
};

export const Projects: CollectionConfig = {
  slug: "projects",
  admin: {
    useAsTitle: "title",
  },
  access: {
    read: () => true,
  },
  orderable: true,
  hooks: {
    // The Profile global shows the featured project, so its cache goes stale too.
    ...revalidateCollection([CACHE_TAGS.projects, CACHE_TAGS.profile]),
    beforeDelete: [
      preventDeleteIfReferenced([
        { global: "profile", field: "featuredProject", label: "the Profile global (featured project)" },
      ]),
    ],
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
      label: "Project Name",
    },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      admin: {
        position: "sidebar",
        description: "URL slug (auto-generated from title, type one if the title is Thai)",
      },
      hooks: {
        beforeValidate: [formatSlug],
      },
    },
    {
      name: "featuredImage",
      type: "upload",
      relationTo: "media",
      required: true,
      label: "Cover Image",
      admin: {
        description: "รูปภาพหน้าปกโปรเจค",
      },
    },
    {
      name: "techStack",
      type: "relationship",
      relationTo: "skills",
      hasMany: true,
      label: "Technology Stack (Relations)",
      admin: {
        description: "เลือกเทคโนโลยีที่ใช้ (ดึงจากคอลเลกชัน Skills)",
      },
    },
    {
      name: "shortDescription",
      type: "textarea",
      label: "Description",
      admin: {
        description: "คำอธิบายสำหรับแสดงบนหน้า Card ของโปรเจค",
      },
    },
    {
      name: "links",
      type: "group",
      admin: {
        position: "sidebar",
      },
      fields: [
        {
          name: "websiteUrl",
          type: "text",
          label: "Live Website URL",
          validate: validateHttpUrl,
        },
      ],
    },
    {
      name: "layers",
      type: "select",
      hasMany: true,
      label: "Stack layers",
      options: PROJECT_LAYERS.map((value) => ({ value, label: LAYER_LABELS[value] })),
      admin: {
        position: "sidebar",
        description: "ส่วนของ stack ที่ทำในโปรเจคนี้ (Frontend + Backend/Database = Full stack)",
      },
    },
    {
      name: "role",
      type: "text",
      label: "Role / Focus",
      admin: {
        position: "sidebar",
        description: "บทบาทของคุณในโปรเจคนี้ (เช่น Lead Frontend Developer)",
      },
    },
    {
      name: "completionDate",
      type: "date",
      label: "Completion Date / Year",
      admin: {
        position: "sidebar",
        date: {
          pickerAppearance: "monthOnly",
          displayFormat: "yyyy-MM",
        },
      },
    },
  ],
};
