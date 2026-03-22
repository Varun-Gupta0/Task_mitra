"use client";

import { useState } from "react";

const categories = [
  "Errands",
  "Tutoring",
  "Event Help",
  "Delivery",
  "Other",
] as const;

export function PostTaskForm() {
  const [posted, setPosted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPosted(true);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-neutral-200/70 bg-white p-6 shadow-md sm:p-8"
    >
      <div className="space-y-5">
        <div>
          <label
            htmlFor="title"
            className="block text-sm font-medium text-neutral-800"
          >
            Title
          </label>
          <input
            id="title"
            name="title"
            type="text"
            required
            placeholder="e.g. Pick up parcel from D-Mart Pandri"
            className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-neutral-900 placeholder:text-neutral-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
          />
        </div>

        <div>
          <label
            htmlFor="description"
            className="block text-sm font-medium text-neutral-800"
          >
            Description
          </label>
          <textarea
            id="description"
            name="description"
            required
            rows={4}
            placeholder="What needs to be done, when, and any must-know details."
            className="mt-1.5 w-full resize-y rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-neutral-900 placeholder:text-neutral-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
          />
        </div>

        <div>
          <label
            htmlFor="category"
            className="block text-sm font-medium text-neutral-800"
          >
            Category
          </label>
          <select
            id="category"
            name="category"
            required
            className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-neutral-900 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
            defaultValue=""
          >
            <option value="" disabled>
              Select a category
            </option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="budget"
              className="block text-sm font-medium text-neutral-800"
            >
              Budget (₹)
            </label>
            <input
              id="budget"
              name="budget"
              type="number"
              min={0}
              step={50}
              required
              placeholder="500"
              className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-neutral-900 placeholder:text-neutral-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
            />
          </div>
          <div>
            <label
              htmlFor="location"
              className="block text-sm font-medium text-neutral-800"
            >
              Location
            </label>
            <input
              id="location"
              name="location"
              type="text"
              required
              placeholder="e.g. Telibandha, Raipur"
              className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-neutral-900 placeholder:text-neutral-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
            />
          </div>
        </div>
      </div>

      {posted && (
        <p
          className="mt-5 rounded-xl border border-teal-200 bg-teal-50 px-4 py-3 text-sm font-medium text-teal-900"
          role="status"
        >
          Posted (demo) — no data was sent. In the real app this would go live
          after review.
        </p>
      )}

      <button
        type="submit"
        className="mt-6 w-full rounded-xl bg-teal-600 px-6 py-3 text-base font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-teal-700 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 sm:w-auto"
      >
        Post Task
      </button>
    </form>
  );
}
