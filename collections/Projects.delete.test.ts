import { describe, expect, it, vi } from "vitest";
import { Projects } from "./Projects";

vi.mock("next/cache", () => ({ revalidateTag: vi.fn(), revalidatePath: vi.fn() }));

const runDelete = (id: number, featuredProject: number | null) => {
  const [hook] = Projects.hooks?.beforeDelete ?? [];
  const findGlobal = vi.fn().mockResolvedValue({ featuredProject });
  const req = { payload: { findGlobal } } as never;
  return { findGlobal, result: hook({ id, req } as never) };
};

describe("Projects delete guard", () => {
  it("blocks deleting the project picked as the Profile featured project", async () => {
    const { findGlobal, result } = runDelete(5, 5);
    await expect(result).rejects.toMatchObject({ status: 409, message: expect.stringContaining("featured project") });
    expect(findGlobal).toHaveBeenCalledWith(expect.objectContaining({ slug: "profile", depth: 0 }));
  });

  it("allows deleting any other project", async () => {
    await expect(runDelete(6, 5).result).resolves.toBeUndefined();
    await expect(runDelete(6, null).result).resolves.toBeUndefined();
  });
});
