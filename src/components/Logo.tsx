import Link from "next/link";

/**
 * Haven mark: a rounded brown tile with a cream roofline. Under the roof,
 * the two walls and the beam form an "H" for Haven.
 * The same drawing is used for the favicon (src/app/icon.svg).
 */
export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="9" className="fill-brand" />
      <g className="stroke-bg" fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 14.5 16 7.5l9 7" />
        <path d="M11 13.5V24M21 13.5V24M11 18.75h10" />
      </g>
    </svg>
  );
}

// Mark + wordmark. `light` flips the text to cream for dark backgrounds.
export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" aria-label="Haven Properties, home" className="group inline-flex items-center gap-2.5">
      <LogoMark className="h-9 w-9 transition-transform group-hover:scale-105" />
      <span className="flex flex-col leading-none">
        <span className={`text-xl font-extrabold tracking-tight ${light ? "text-bg" : "text-brand"}`}>Haven</span>
        <span className={`pt-0.5 text-[9px] font-bold uppercase tracking-[0.22em] ${light ? "text-bg/70" : "text-fg-subtle"}`}>
          Properties
        </span>
      </span>
    </Link>
  );
}
