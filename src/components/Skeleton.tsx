import Nav from "./Nav";

/* ------------------------------------------------------------------
   Loading skeletons: grey shimmering shapes in the layout of the page
   that's on its way. Next.js shows a route's loading.tsx the instant a
   link is tapped, while the real page is fetched, so slow connections
   see the page "take shape" instead of a frozen screen.
   The shimmer itself is the .skeleton class in globals.css.
   aria-hidden + the sr-only text: screen readers just hear "Loading".
   ------------------------------------------------------------------ */

export function Skeleton({ className = "" }: { className?: string }) {
  return <div aria-hidden className={`skeleton ${className}`} />;
}

/** Page frame: the real header (it's already loaded) plus a skeleton body */
export function SkeletonPage({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Nav />
      <main className="pt-20" aria-busy="true">
        <span className="sr-only" role="status">Loading…</span>
        {children}
      </main>
    </>
  );
}

/** A listing or article card: photo, then two lines of text */
export function CardSkeleton() {
  return (
    <div className="flex flex-col gap-3">
      <Skeleton className="aspect-[4/3] w-full !rounded-lg" />
      <Skeleton className="h-5 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
    </div>
  );
}

/** Lines of paragraph text, the last one shorter like real text */
export function TextSkeleton({ lines = 3 }: { lines?: number }) {
  return (
    <div className="flex flex-col gap-2.5">
      {Array.from({ length: lines }, (_, i) => (
        <Skeleton key={i} className={`h-4 ${i === lines - 1 ? "w-2/3" : "w-full"}`} />
      ))}
    </div>
  );
}
