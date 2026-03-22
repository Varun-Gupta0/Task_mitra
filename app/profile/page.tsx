import { BadgeCheck, Star } from "lucide-react";
import Link from "next/link";
import { PageContainer } from "@/components/PageContainer";

export default function ProfilePage() {
  return (
    <PageContainer>
      <div className="mx-auto max-w-md">
        <div className="overflow-hidden rounded-2xl border border-neutral-200/70 bg-white shadow-md">
          <div className="bg-gradient-to-br from-teal-600 to-teal-700 px-6 py-8 text-center text-white">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-4 border-white/30 bg-white/10 text-2xl font-bold backdrop-blur">
              RS
            </div>
            <h1 className="mt-4 text-xl font-semibold">Rohit Sharma</h1>
            <p className="mt-1 text-sm text-teal-100">Worker</p>
          </div>

          <div className="space-y-5 px-6 py-6 text-center">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-900">
              <BadgeCheck className="h-4 w-4 shrink-0" aria-hidden />
              Aadhaar Verified
            </div>

            <div className="flex items-center justify-center gap-2 text-neutral-900">
              <Star
                className="h-6 w-6 fill-amber-400 text-amber-400"
                aria-hidden
              />
              <span className="text-2xl font-bold tabular-nums">4.5</span>
              <span className="text-sm text-neutral-500">rating</span>
            </div>

            <p className="text-sm text-neutral-600">
              <span className="font-semibold text-neutral-900">12</span> jobs
              completed
            </p>

            <Link
              href="/tasks"
              className="inline-flex w-full items-center justify-center rounded-xl border border-neutral-200 bg-white py-3 text-sm font-semibold text-neutral-900 shadow-sm transition hover:border-teal-200 hover:bg-teal-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
            >
              Find Work Near You
            </Link>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
