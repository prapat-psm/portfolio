import type { GlobalAfterChangeHook } from "payload";

/**
 * The Profile global keeps one resume file. After a new file is saved, delete every other
 * doc in `resumes` (and its PDF in the bucket) so old versions don't pile up.
 */
export const keepOnlyCurrentResume: GlobalAfterChangeHook = async ({ doc, req }) => {
  const file = (doc as { file?: number | { id: number } | null }).file;
  const id = typeof file === "object" && file !== null ? file.id : file;
  if (id == null) return doc;

  await req.payload.delete({
    collection: "resumes",
    where: { id: { not_equals: id } },
    req,
  });
  return doc;
};
