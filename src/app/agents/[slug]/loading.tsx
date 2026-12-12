import { CardSkeleton, Skeleton, SkeletonPage, TextSkeleton } from "@/components/Skeleton";

// Shown instantly while an agent's profile loads: photo, name, bio, their listings
export default function Loading() {
  return (
    <SkeletonPage>
      <div className="container-x py-10">
        <div className="flex items-center gap-5">
          <Skeleton className="h-24 w-24 shrink-0 !rounded-full" />
          <div className="flex flex-1 flex-col gap-2.5">
            <Skeleton className="h-8 w-1/2 max-w-sm" />
            <Skeleton className="h-4 w-1/3 max-w-xs" />
          </div>
        </div>
        <div className="mt-10 max-w-2xl">
          <TextSkeleton lines={4} />
        </div>
        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }, (_, i) => <CardSkeleton key={i} />)}
        </div>
      </div>
    </SkeletonPage>
  );
}
