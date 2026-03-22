import { PageContainer } from "@/components/PageContainer";
import { getRentals } from "@/lib/rentals";
import { MapPin } from "lucide-react";

export default function RentalsPage() {
  const listings = getRentals();

  return (
    <PageContainer>
      <div className="rounded-2xl border border-dashed border-neutral-200/80 bg-neutral-50/50 px-4 py-3 sm:px-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
          New · Additional Services
        </p>
        <p className="mt-1 text-sm text-neutral-600">
          Optional add-on for the TaskMitra vision — not core to everyday tasks.
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
          Rentals
        </h1>
        <p className="max-w-2xl text-neutral-600">
          Sample PG and room listings in Raipur — tap Contact in a real product
          to reach the host.
        </p>
      </div>

      <ul className="mt-8 grid gap-4 opacity-95 sm:grid-cols-2">
        {listings.map((item) => (
          <li key={item.id}>
            <article className="flex h-full flex-col rounded-2xl border border-neutral-200/70 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">
              <h2 className="text-lg font-semibold text-neutral-900">
                {item.title}
              </h2>
              <p className="mt-3 text-2xl font-bold tabular-nums text-teal-700">
                ₹{item.pricePerMonth.toLocaleString("en-IN")}
                <span className="text-sm font-normal text-neutral-500">
                  /month
                </span>
              </p>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-neutral-600">
                <MapPin className="h-4 w-4 shrink-0 text-neutral-400" aria-hidden />
                {item.location}
              </p>
              <div className="mt-5 flex-1" />
              <button
                type="button"
                className="cursor-default rounded-xl border border-neutral-200 bg-neutral-50 py-2.5 text-sm font-semibold text-neutral-700 transition hover:border-neutral-300 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
              >
                Contact
              </button>
            </article>
          </li>
        ))}
      </ul>
    </PageContainer>
  );
}
