import { BadgeCheck, Star } from "lucide-react";
import type { Task } from "@/lib/types";

export function EmployerTrust({
  task,
  variant = "card",
}: {
  task: Task;
  variant?: "card" | "detail";
}) {
  const dense = variant === "card";

  return (
    <div
      className={`flex flex-wrap items-center gap-x-3 gap-y-2 ${dense ? "text-xs" : "text-sm"}`}
    >
      <span className="inline-flex items-center gap-1 font-medium text-neutral-900">
        {task.employerName}
      </span>
      {task.employerVerified && (
        <span className="inline-flex items-center gap-1 rounded-full border border-teal-200 bg-teal-50 px-2 py-0.5 text-[11px] font-semibold text-teal-900">
          <BadgeCheck className="h-3.5 w-3.5 shrink-0" aria-hidden />
          Aadhaar Verified
        </span>
      )}
      <span className="inline-flex items-center gap-1 text-neutral-700">
        <Star
          className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
          aria-hidden
        />
        <span className="font-semibold">{task.employerRating.toFixed(1)}</span>
      </span>
      <span className="text-neutral-500">
        {task.employerJobsCompleted} jobs completed
      </span>
    </div>
  );
}
