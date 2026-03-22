import type { ReactNode } from "react";

export function PageContainer({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 ${className}`}
    >
      {children}
    </div>
  );
}
