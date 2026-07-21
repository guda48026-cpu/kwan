"use client";

import Link from "next/link";
import { BookOpen, ChevronDown, Search, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Home", href: "/", active: true },
  { label: "Primary (P1 – P7)", href: "/primary", dropdown: true },
  { label: "Secondary (S1 – S6)", href: "/secondary", dropdown: true },
  { label: "Revision Centre", href: "/revision", dropdown: true },
  { label: "Past Papers", href: "/past-papers" },
  { label: "Academy", href: "/academy", badge: "New" },
  { label: "AI Tutor", href: "/ai-tutor" },
  { label: "More", href: "#", dropdown: true },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between gap-6 px-6 lg:px-10">
        <Link
          href="/"
          className="focus-ring flex items-center gap-2.5 shrink-0"
          aria-label="KWAN home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-kwan-navy text-kwan-yellow">
            <BookOpen className="h-5 w-5" strokeWidth={2.25} />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-xl font-extrabold tracking-tight text-kwan-navy">
              KWAN
            </span>
            <span className="mt-0.5 text-[10px] font-medium tracking-wide text-slate-400">
              Knowledge Without Any Limits
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden flex-1 items-center gap-1 xl:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "focus-ring group relative flex items-center gap-1 whitespace-nowrap rounded-md px-3 py-2 text-[14.5px] font-medium text-slate-600 transition-colors hover:text-kwan-navy",
                item.active && "text-kwan-navy",
              )}
            >
              {item.label}
              {item.badge && (
                <span className="ml-1 rounded-full bg-emerald-500 px-1.5 py-0.5 text-[10px] font-bold leading-none text-white">
                  {item.badge}
                </span>
              )}
              {item.dropdown && <ChevronDown className="h-3.5 w-3.5 opacity-60" />}
              {item.active && (
                <span className="absolute -bottom-[26px] left-3 right-3 h-[3px] rounded-full bg-kwan-yellow" />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            aria-label="Search"
            className="focus-ring hidden h-10 w-10 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 hover:text-kwan-navy md:flex"
          >
            <Search className="h-[18px] w-[18px]" />
          </button>
          <button
            aria-label="Toggle theme"
            className="focus-ring hidden h-10 w-10 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 hover:text-kwan-navy md:flex"
          >
            <Sun className="h-[18px] w-[18px]" />
          </button>
          <Link
            href="/login"
            className="focus-ring hidden rounded-lg border border-kwan-blue px-4 py-2 text-sm font-semibold text-kwan-blue transition-colors hover:bg-blue-50 sm:inline-flex"
          >
            Log In
          </Link>
          <Link
            href="/signup"
            className="focus-ring inline-flex rounded-lg bg-kwan-blue px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </header>
  );
}
