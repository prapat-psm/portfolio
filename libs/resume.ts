/** Resume part of the Profile global as read with `RELATION_QUERY` (file populated). */
type ResumeGlobal = {
  file?:
    | number
    | { url?: string | null; filename?: string | null; updatedAt: string }
    | null;
};

export type ResumeLink = { url: string; filename: string | null; year: number };

/** Link for the home page download button, or null when no PDF is uploaded yet. */
export const getResumeLink = (resume: ResumeGlobal): ResumeLink | null => {
  const file = resume.file;
  if (!file || typeof file !== "object" || !file.url) return null;
  return {
    url: file.url,
    filename: file.filename ?? null,
    year: new Date(file.updatedAt).getUTCFullYear(),
  };
};
