import Link from "next/link";
import { MapPin } from "lucide-react";
import type { Task } from "@/lib/types";
import { TaskBadges } from "./TaskBadges";
import { EmployerTrust } from "./EmployerTrust";

export function TaskCard({ task }: { task: Task }) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-neutral-200/70 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-teal-200/80 hover:shadow-md">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h2 className="text-[17px] font-semibold leading-snug text-neutral-900">
          {task.title}
        </h2>
        <p className="shrink-0 text-xl font-bold tabular-nums text-teal-700">
          ₹{task.price}
        </p>
      </div>

      <div className="mt-3">
        <TaskBadges task={task} />
      </div>

      <p className="mt-3 flex items-start gap-1.5 text-sm leading-relaxed text-neutral-600">
        <MapPin
          className="mt-0.5 h-4 w-4 shrink-0 text-neutral-400"
          aria-hidden
        />
        {task.location}
      </p>

      <div className="mt-3 border-t border-neutral-100 pt-3">
        <EmployerTrust task={task} variant="card" />
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {task.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-medium text-neutral-700"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-5 flex-1" />

      <Link
        href={`/tasks/${task.id}`}
        className="mt-2 inline-flex w-full items-center justify-center rounded-xl border border-neutral-200 bg-white py-2.5 text-sm font-semibold text-neutral-900 shadow-sm transition hover:border-teal-300 hover:bg-teal-50 hover:text-teal-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 active:scale-[0.99]"
      >
        View Details
      </Link>
    </article>
  );
}
