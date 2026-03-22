"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/tasks", label: "Tasks" },
  { href: "/post", label: "Post" },
  { href: "/rentals", label: "Rentals" },
  { href: "/profile", label: "Profile" },
] as const;

function DesktopNav() {
  const pathname = usePathname();

  return (
    <ul className="flex flex-row items-center gap-0.5">
      {navItems.map(({ href, label }) => {
        const active =
          href === "/"
            ? pathname === "/"
            : pathname === href || pathname.startsWith(`${href}/`);
        return (
          <li key={href}>
            <Link
              href={href}
              aria-current={active ? "page" : undefined}
              className={`block rounded-lg px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 ${
                active
                  ? "bg-teal-600 text-white shadow-sm"
                  : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
              }`}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200/80 bg-white/95 backdrop-blur-md md:z-50">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="min-w-0">
          <Link
            href="/"
            className="block truncate text-lg font-semibold tracking-tight text-neutral-900 transition hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 rounded-md"
          >
            TaskMitra
          </Link>
          <p className="hidden text-xs text-neutral-500 sm:block">
            Raipur · hyperlocal tasks
          </p>
        </div>

        <nav className="hidden md:block" aria-label="Main">
          <DesktopNav />
        </nav>
      </div>
    </header>
  );
}
