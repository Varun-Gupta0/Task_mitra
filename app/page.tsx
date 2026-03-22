import Link from "next/link";
import { ArrowRight, MapPinned, ShieldCheck, Zap } from "lucide-react";
import { PageContainer } from "@/components/PageContainer";

export default function Home() {
  return (
    <PageContainer className="flex flex-col justify-center py-12 sm:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-200/80 bg-teal-50/90 px-3 py-1 text-xs font-semibold text-teal-900">
          <Zap className="h-3.5 w-3.5" aria-hidden />
          Live tasks · Raipur
        </p>
        <h1 className="text-balance text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl md:text-5xl">
          TaskMitra – Connecting People to Everyday Work
        </h1>
        <p className="mt-5 text-lg text-neutral-600 sm:text-xl">
          Find help or earn from small tasks near you
        </p>
        <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <Link
            href="/role"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-6 py-3.5 text-base font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-teal-700 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 active:scale-[0.99]"
          >
            Find Work Near You
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link
            href="/post"
            className="inline-flex items-center justify-center rounded-xl border border-neutral-200 bg-white px-6 py-3.5 text-base font-semibold text-neutral-900 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 active:scale-[0.99]"
          >
            Post a Task
          </Link>
        </div>
      </div>

      <div className="mx-auto mt-14 grid max-w-3xl gap-4 sm:grid-cols-3">
        {[
          {
            title: "Hyperlocal",
            body: "See distance and neighbourhood before you say yes.",
            icon: MapPinned,
          },
          {
            title: "Trust-first",
            body: "Ratings, completed jobs, and verification on every task.",
            icon: ShieldCheck,
          },
          {
            title: "Fast match",
            body: "Urgent posts and “available now” when timing matters.",
            icon: Zap,
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
          <div
            key={item.title}
            className="rounded-2xl border border-neutral-200/70 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <Icon
              className="h-5 w-5 text-teal-700"
              aria-hidden
            />
            <h2 className="mt-3 text-sm font-semibold text-neutral-900">
              {item.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
              {item.body}
            </p>
          </div>
          );
        })}
      </div>
    </PageContainer>
  );
}
