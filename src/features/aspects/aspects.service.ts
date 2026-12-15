import { apiGet } from "@/lib/api-client";
import type { AspectCategory } from "./aspects.types";

export async function getAspects(): Promise<AspectCategory[]> {
  const aspects = await apiGet<AspectCategory[]>("/aspects");
  return aspects.filter((aspect) => aspect.active);
}

/** Peta code -> name dari AspectCategory, untuk menampilkan nama aspek di UI. */
export function createAspectNameMap(aspects: AspectCategory[]) {
  return new Map(aspects.map((aspect) => [aspect.code, aspect.name]));
}
