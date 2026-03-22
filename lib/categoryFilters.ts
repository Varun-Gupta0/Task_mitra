import type { Task, TaskCategorySlug } from "./types";

export type CategoryFilterId = "all" | TaskCategorySlug;

export const CATEGORY_FILTERS: {
  id: CategoryFilterId;
  label: string;
}[] = [
  { id: "all", label: "All" },
  { id: "errands", label: "Errands" },
  { id: "tutoring", label: "Tutoring" },
  { id: "event", label: "Event Help" },
  { id: "delivery", label: "Delivery" },
];

export function filterTasksByCategory(
  tasks: Task[],
  filter: CategoryFilterId,
): Task[] {
  if (filter === "all") return tasks;
  return tasks.filter((t) => t.category === filter);
}
