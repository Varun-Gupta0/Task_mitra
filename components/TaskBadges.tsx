import type { Task } from "@/lib/types";

export function TaskBadges({ task, compact }: { task: Task; compact?: boolean }) {
  return (
    <div
      className={`flex flex-wrap items-center gap-2 ${compact ? "" : "gap-2"}`}
    >
      <span
        className="inline-flex items-center rounded-full border border-neutral-200 bg-neutral-50 px-2.5 py-0.5 text-[11px] font-medium text-neutral-700"
        title="When this was posted"
      >
        {task.postedAgo}
      </span>
      {task.urgent && (
        <span className="inline-flex items-center rounded-full border border-red-200 bg-red-50 px-2.5 py-0.5 text-[11px] font-semibold text-red-800">
          Urgent
        </span>
      )}
      {task.availableNow && (
        <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
          Available Now
        </span>
      )}
    </div>
  );
}
