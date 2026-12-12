import { Skeleton, SkeletonPage, TextSkeleton } from "@/components/Skeleton";

// Shown instantly while a single listing loads: title, photo gallery, details + booking card
export default function Loading() {
  return (
    <SkeletonPage>
      <div className="container-x pb-5 pt-10">
        <Skeleton className="mb-3 h-4 w-40" />
        <Skeleton className="mb-3 h-10 w-2/3 max-w-xl" />
        <Skeleton className="h-5 w-1/3 max-w-xs" />
      </div>
      <div className="container-x grid grid-cols-1 gap-3 md:grid-cols-4 md:grid-rows-2">
        <Skeleton className="h-[260px] !rounded-lg md:col-span-2 md:row-span-2 md:h-[420px]" />
        <Skeleton className="hidden !rounded-lg md:block" />
        <Skeleton className="hidden !rounded-lg md:block" />
        <Skeleton className="hidden !rounded-lg md:block" />
        <Skeleton className="hidden !rounded-lg md:block" />
      </div>
      <div className="container-x grid grid-cols-1 gap-10 py-12 lg:grid-cols-12">
        <div className="flex flex-col gap-8 lg:col-span-7">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-16" />)}
          </div>
          <TextSkeleton lines={5} />
          <TextSkeleton lines={4} />
        </div>
        <Skeleton className="h-80 !rounded-lg lg:col-span-5" />
      </div>
    </SkeletonPage>
  );
}
