"use client";

import Link from "next/link";
import { useState } from "react";
import Icon from "@/components/Icon";

// Real destinations for the design's nav items
const links = [
  { label: "Home", href: "/" },
  { label: "Buy", href: "/residences?intent=buy" },
  { label: "Rent", href: "/residences?intent=rent" },
  { label: "Agents", href: "/agents" },
  { label: "List property", href: "/list-property" },
  { label: "Contact", href: "#contact" },
];

// Home page header: espresso wordmark, centred links, sticky with a soft blur.
export default function HomeHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-bg/95 backdrop-blur-sm">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-[8px] bg-brand text-bg transition-transform group-hover:scale-105">
            <Icon name="home" className="h-5 w-5" strokeWidth={2.2} />
          </span>
          <span className="text-xl font-extrabold tracking-tight">Haven</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 text-sm font-semibold text-fg-muted md:flex">
          {links.map((l) => (
            <Link key={l.label} href={l.href} className="transition-colors hover:text-brand">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          <Link href="/residences" aria-label="Search properties" className="rounded-full p-2 transition-colors hover:bg-sand">
            <Icon name="search" className="h-5 w-5" strokeWidth={2} />
          </Link>
          <Link href="/signin" aria-label="Sign in" className="rounded-full p-2 transition-colors hover:bg-sand">
            <Icon name="user" className="h-5 w-5" strokeWidth={2} />
          </Link>
          <Link
            href="/signin?tab=signup"
            className="ml-1 hidden rounded-[8px] bg-brand px-6 py-2.5 text-sm font-semibold text-bg transition-colors hover:bg-brand-hover sm:inline-block"
          >
            Sign up
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="rounded-full p-2 transition-colors hover:bg-sand md:hidden"
          >
            <Icon name={open ? "close" : "menu"} className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Phone menu */}
      {open && (
        <nav aria-label="Primary" className="border-t border-border bg-bg md:hidden">
          <ul className="mx-auto flex max-w-7xl flex-col px-4 py-2 sm:px-6">
            {links.map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-sm font-semibold text-fg-muted hover:text-brand"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="py-3">
              <Link
                href="/signin?tab=signup"
                onClick={() => setOpen(false)}
                className="block rounded-[8px] bg-brand px-6 py-3 text-center text-sm font-semibold text-bg"
              >
                Sign up
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
