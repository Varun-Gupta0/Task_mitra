"use client";

import { useMemo, useState } from "react";
import type { Task } from "@/lib/types";
import {
  CATEGORY_FILTERS,
  filterTasksByCategory,
  type CategoryFilterId,
} from "@/lib/categoryFilters";
import { TaskCard } from "./TaskCard";
import { EmptyTasksState } from "./EmptyTasksState";

export function TaskFeedClient({ tasks }: { tasks: Task[] }) {
  const [filter, setFilter] = useState<CategoryFilterId>("all");

  const filtered = useMemo(
    () => filterTasksByCategory(tasks, filter),
    [tasks, filter],
  );

  const emptyGlobal = tasks.length === 0;
  const emptyFilter = !emptyGlobal && filtered.length === 0;

  return (
    <div>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
            Tasks near you
          </h1>
          <p className="mt-1 text-neutral-600">
            Hyperlocal gigs in Raipur — verified employers, clear pay, distance
            shown upfront.
          </p>
        </div>
      </div>

      <div className="relative mt-6">
        <div
          className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
          role="tablist"
          aria-label="Filter by category"
        >
          {CATEGORY_FILTERS.map(({ id, label }) => {
            const active = filter === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(id)}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 ${
                  active
                    ? "border-teal-600 bg-teal-600 text-white shadow-sm"
                    : "border-neutral-200 bg-white text-neutral-700 shadow-sm hover:border-teal-200 hover:bg-teal-50/80"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {emptyGlobal ? (
        <div className="mt-8">
          <EmptyTasksState variant="global" />
        </div>
      ) : emptyFilter ? (
        <div className="mt-8">
          <EmptyTasksState variant="filter" />
        </div>
      ) : (
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {filtered.map((task) => (
            <li key={task.id}>
              <TaskCard task={task} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
