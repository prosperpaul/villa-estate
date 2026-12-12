import { CardSkeleton, Skeleton, SkeletonPage } from "@/components/Skeleton";

// Shown instantly while /residences loads: search strip, heading, grid of cards
export default function Loading() {
  return (
    <SkeletonPage>
      <div className="border-b border-border bg-surface">
        <div className="container-x grid grid-cols-1 gap-3 py-5 md:grid-cols-4">
          {Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-11" />)}
        </div>
      </div>
      <div className="container-x py-10">
        <Skeleton className="mb-3 h-10 w-3/4 max-w-lg" />
        <Skeleton className="mb-10 h-5 w-1/2 max-w-md" />
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, i) => <CardSkeleton key={i} />)}
        </div>
      </div>
    </SkeletonPage>
  );
}
