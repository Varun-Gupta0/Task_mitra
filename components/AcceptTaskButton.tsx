"use client";

import Link from "next/link";
import { useState } from "react";

export function AcceptTaskButton() {
  const [accepted, setAccepted] = useState(false);

  if (accepted) {
    return (
      <div className="flex w-full flex-col gap-3 sm:w-auto sm:max-w-sm">
        <p className="text-sm font-medium text-teal-900">
          You&apos;re in — this is a demo (no real booking).
        </p>
        <Link
          href="/profile"
          className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-teal-200 bg-teal-50 px-6 py-3 text-center text-sm font-semibold text-teal-900 transition hover:bg-teal-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
        >
          View your profile
        </Link>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setAccepted(true)}
      className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-teal-600 px-8 py-3 text-base font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-teal-700 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 sm:w-auto active:scale-[0.99]"
    >
      Accept Task
    </button>
  );
}
