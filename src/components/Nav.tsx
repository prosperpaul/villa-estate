"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import Icon from "./Icon";
import { useFavorites } from "@/lib/useFavorites";
import { signOutAction } from "@/app/signin/actions";

// The one site header. Every public page renders <Nav />.
const links = [
  { label: "Home", href: "/" },
  { label: "Residences", href: "/residences" },
  { label: "Agents", href: "/agents" },
  { label: "Mortgage", href: "/mortgage" },
  { label: "List property", href: "/list-property" },
  { label: "Contact", href: "#contact" }, // every page's footer has id="contact"
];

const STUDIO_ROLES = ["owner", "admin", "editor"];
type SessionUser = { name?: string; role?: string } | null;

// Same active rule everywhere: Home only on "/", the rest by path prefix
function isActive(pathname: string, href: string) {
  if (href.startsWith("#")) return false;
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

// `transparent` is accepted so older pages that pass it still compile.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default function Nav({ transparent = false }: { transparent?: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<SessionUser>(null);
  // True once the page is scrolled: the header then gets a soft shadow to sit above the content
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const { count } = useFavorites();

  // Ask NextAuth who is signed in. Doing it in the browser keeps pages static and fast.
  useEffect(() => {
    let alive = true;
    fetch("/api/auth/session")
      .then((r) => (r.ok ? r.json() : null))
      .then((s) => alive && setUser(s?.user ?? null))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  const isStudio = !!user?.role && STUDIO_ROLES.includes(user.role);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-border bg-bg/95 backdrop-blur-sm transition-shadow duration-300 ${
        scrolled ? "shadow-[0_6px_20px_-12px_rgba(22,20,18,0.25)]" : ""
      }`}
    >
      <div className="container-x flex h-20 items-center justify-between gap-6">
        <Logo />

        {/* Desktop links, centred */}
        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {links.map((l) => {
            const active = isActive(pathname, l.href);
            return (
              <Link
                key={l.label}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={`relative py-1 text-sm font-semibold transition-colors ${
                  active ? "text-brand" : "text-fg-muted hover:text-brand"
                }`}
              >
                {l.label}
                {active && <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-brand" />}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <Link href="/residences" aria-label="Search properties" className="rounded-full p-2 text-fg transition-colors hover:bg-sand">
            <Icon name="search" className="h-5 w-5" strokeWidth={2} />
          </Link>
          <Link href="/saved" aria-label="Saved residences" className="relative rounded-full p-2 text-fg transition-colors hover:bg-sand">
            <Icon name="heart" className="h-5 w-5" strokeWidth={2} />
            {count > 0 && (
              <span className="absolute right-0 top-0 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-brand px-1 text-[10px] font-bold leading-none text-bg">
                {count}
              </span>
            )}
          </Link>
          <Link
            href={user ? (isStudio ? "/admin" : "/saved") : "/signin"}
            aria-label={user ? (isStudio ? "Open the studio" : "Your account") : "Sign in"}
            title={user?.name}
            className="hidden rounded-full p-2 text-fg transition-colors hover:bg-sand sm:inline-flex"
          >
            <Icon name="user" className="h-5 w-5" strokeWidth={2} />
          </Link>

          {/* Dark CTA: Sign up for visitors, Sign out once signed in */}
          {user ? (
            <form action={signOutAction} className="ml-1 hidden sm:block">
              <button type="submit" className="btn btn-primary !px-5 !py-2.5">Sign out</button>
            </form>
          ) : (
            <Link href="/signin?tab=signup" className="btn btn-primary ml-1 hidden !px-5 !py-2.5 sm:inline-flex">
              Sign up
            </Link>
          )}

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="rounded-full p-2 text-fg transition-colors hover:bg-sand lg:hidden"
          >
            <Icon name={open ? "close" : "menu"} className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Phone/tablet menu */}
      {open && (
        <nav aria-label="Primary" className="menu-in border-t border-border bg-bg lg:hidden">
          <ul className="container-x flex flex-col py-2">
            {links.map((l) => {
              const active = isActive(pathname, l.href);
              return (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`block py-3 text-sm font-semibold ${active ? "text-brand" : "text-fg-muted hover:text-brand"}`}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
            <li className="flex gap-3 py-3">
              {user ? (
                <form action={signOutAction} className="flex-1">
                  <button type="submit" className="btn btn-primary w-full">Sign out</button>
                </form>
              ) : (
                <>
                  <Link href="/signin" onClick={() => setOpen(false)} className="btn btn-secondary flex-1">Sign in</Link>
                  <Link href="/signin?tab=signup" onClick={() => setOpen(false)} className="btn btn-primary flex-1">Sign up</Link>
                </>
              )}
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
