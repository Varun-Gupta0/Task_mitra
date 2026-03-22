import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin } from "lucide-react";
import { PageContainer } from "@/components/PageContainer";
import { AcceptTaskButton } from "@/components/AcceptTaskButton";
import { TaskBadges } from "@/components/TaskBadges";
import { EmployerTrust } from "@/components/EmployerTrust";
import { getTaskById } from "@/lib/tasks";

type Props = { params: Promise<{ id: string }> };

export default async function TaskDetailPage({ params }: Props) {
  const { id } = await params;
  const task = getTaskById(id);

  if (!task) {
    notFound();
  }

  return (
    <PageContainer>
      <Link
        href="/tasks"
        className="inline-flex text-sm font-medium text-teal-700 transition hover:text-teal-800 focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
      >
        ← Back to tasks
      </Link>

      <article className="mt-6 overflow-hidden rounded-2xl border border-neutral-200/70 bg-white shadow-sm sm:p-0">
        <div className="border-b border-neutral-100 bg-gradient-to-br from-teal-50/80 to-white px-6 py-5 sm:px-8">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <h1 className="text-pretty text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
              {task.title}
            </h1>
            <p className="shrink-0 text-3xl font-bold tabular-nums text-teal-700">
              ₹{task.price}
            </p>
          </div>
          <div className="mt-4">
            <TaskBadges task={task} />
          </div>
        </div>

        <div className="space-y-6 px-6 py-6 sm:px-8">
          <p className="whitespace-pre-wrap text-[15px] leading-relaxed text-neutral-700">
            {task.description}
          </p>

          <div className="rounded-xl border border-neutral-100 bg-neutral-50/80 p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-neutral-500">
              Employer
            </p>
            <div className="mt-3">
              <EmployerTrust task={task} variant="detail" />
            </div>
          </div>

          <div className="flex flex-wrap items-start gap-4 rounded-xl border border-neutral-100 bg-white p-4">
            <div className="flex min-w-0 flex-1 items-start gap-3">
              <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-800">
                <MapPin className="h-5 w-5" aria-hidden />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-wide text-neutral-500">
                  Location & distance
                </p>
                <p className="mt-1 font-medium text-neutral-900">{task.location}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 border-t border-neutral-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-neutral-500">
                Offer
              </p>
              <p className="text-2xl font-bold tabular-nums text-teal-700">
                ₹{task.price}
              </p>
            </div>
            <AcceptTaskButton />
          </div>
        </div>
      </article>
    </PageContainer>
  );
}
