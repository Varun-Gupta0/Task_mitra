import tasksData from "@/data/tasks.json";
import type { Task } from "./types";

export function getTasks(): Task[] {
  return tasksData as Task[];
}

export function getTaskById(id: string): Task | undefined {
  return getTasks().find((t) => t.id === id);
}
