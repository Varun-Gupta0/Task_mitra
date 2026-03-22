import Link from "next/link";
import { Briefcase, HandHeart } from "lucide-react";
import { PageContainer } from "@/components/PageContainer";

export default function RolePage() {
  return (
    <PageContainer>
      <div className="mx-auto max-w-lg text-center">
        <h1 className="text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
          How do you want to use TaskMitra?
        </h1>
        <p className="mt-2 text-neutral-600">
          Pick a path to explore the demo — workers browse tasks; employers post
          work.
        </p>
      </div>

      <div className="mx-auto mt-10 grid max-w-3xl gap-6 sm:grid-cols-2">
        <Link
          href="/post"
          className="group flex flex-col rounded-2xl border border-neutral-200/70 bg-white p-8 text-left shadow-sm transition duration-200 hover:-translate-y-1 hover:border-teal-200 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
        >
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700 transition group-hover:bg-teal-100">
            <HandHeart className="h-6 w-6" aria-hidden />
          </span>
          <span className="mt-6 text-lg font-semibold text-neutral-900">
            I need help
          </span>
          <span className="mt-1 text-sm font-medium text-neutral-500">
            Employer
          </span>
          <p className="mt-3 text-sm leading-relaxed text-neutral-600">
            Post errands, delivery, events, or tutoring — set a fair budget and
            meet verified workers.
          </p>
        </Link>

        <Link
          href="/tasks"
          className="group flex flex-col rounded-2xl border border-neutral-200/70 bg-white p-8 text-left shadow-sm transition duration-200 hover:-translate-y-1 hover:border-teal-200 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
        >
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-neutral-100 text-neutral-800 transition group-hover:bg-teal-50 group-hover:text-teal-800">
            <Briefcase className="h-6 w-6" aria-hidden />
          </span>
          <span className="mt-6 text-lg font-semibold text-neutral-900">
            I want to work
          </span>
          <span className="mt-1 text-sm font-medium text-neutral-500">Worker</span>
          <p className="mt-3 text-sm leading-relaxed text-neutral-600">
            Browse open tasks near you, compare pay and distance, then accept
            when it fits.
          </p>
          <span className="mt-5 inline-flex items-center text-sm font-semibold text-teal-700 group-hover:text-teal-800">
            Find Work Near You →
          </span>
        </Link>
      </div>
    </PageContainer>
  );
}
