/** Sesuai schema AspectCategoryResponse dari GET /aspects. */
export type AspectCategory = {
  id: number;
  code: string;
  name: string;
  description: string | null;
  default_priority: string;
  active: boolean;
  created_at: string;
  updated_at: string;
};
