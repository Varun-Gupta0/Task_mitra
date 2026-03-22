import { MapPinOff } from "lucide-react";

type Variant = "global" | "filter";

export function EmptyTasksState({ variant = "global" }: { variant?: Variant }) {
  const isFilter = variant === "filter";

  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-neutral-200 bg-white/80 px-6 py-16 text-center shadow-sm">
      <div
        className="flex h-16 w-16 items-center justify-center rounded-2xl bg-neutral-100 text-neutral-400"
        aria-hidden
      >
        <MapPinOff className="h-8 w-8" />
      </div>
      <h2 className="mt-5 text-lg font-semibold text-neutral-900">
        {isFilter
          ? "No tasks in this category"
          : "No tasks nearby right now"}
      </h2>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-neutral-600">
        {isFilter
          ? "Try another filter or check back later — new tasks are added through the day."
          : "Try expanding your range or check back later."}
      </p>
    </div>
  );
}
