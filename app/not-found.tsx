import Link from "next/link";
import { PageContainer } from "@/components/PageContainer";

export default function NotFound() {
  return (
    <PageContainer className="flex flex-col items-center justify-center py-24 text-center">
      <p className="text-sm font-medium text-teal-700">404</p>
      <h1 className="mt-2 text-2xl font-semibold text-neutral-900">
        Page not found
      </h1>
      <p className="mt-2 max-w-sm text-neutral-600">
        That task or page doesn&apos;t exist in this demo.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex rounded-xl bg-teal-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-teal-700 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
      >
        Back to home
      </Link>
    </PageContainer>
  );
}
