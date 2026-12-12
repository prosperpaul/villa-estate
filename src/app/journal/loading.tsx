import { CardSkeleton, Skeleton, SkeletonPage, TextSkeleton } from "@/components/Skeleton";

// Shown instantly while the journal loads: heading, lead article, more articles
export default function Loading() {
  return (
    <SkeletonPage>
      <div className="container-x py-12">
        <Skeleton className="mb-10 h-12 w-2/3 max-w-md" />
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <Skeleton className="aspect-[16/10] w-full !rounded-lg lg:col-span-7" />
          <div className="flex flex-col justify-center gap-4 lg:col-span-5">
            <Skeleton className="h-8 w-3/4" />
            <TextSkeleton lines={3} />
          </div>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }, (_, i) => <CardSkeleton key={i} />)}
        </div>
      </div>
    </SkeletonPage>
  );
}
