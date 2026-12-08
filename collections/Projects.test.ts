import { describe, expect, it, vi } from "vitest";
import { Projects } from "./Projects";
import { PROJECT_LAYERS } from "@/libs/project-layers";

vi.mock("next/cache", () => ({ revalidateTag: vi.fn(), revalidatePath: vi.fn() }));

describe("Projects collection", () => {
  it("has stack layers to tell full stack projects apart", () => {
    const layers = Projects.fields.find((f) => "name" in f && f.name === "layers");
    expect(layers).toMatchObject({ type: "select", hasMany: true });
    const values = (layers as { options: { value: string }[] }).options.map((o) => o.value);
    expect(values).toEqual([...PROJECT_LAYERS]);
  });
});
