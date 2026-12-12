import { Skeleton, SkeletonPage, TextSkeleton } from "@/components/Skeleton";

// Shown instantly while an article loads: title, cover photo, paragraphs
export default function Loading() {
  return (
    <SkeletonPage>
      <div className="container-x max-w-4xl pb-10 pt-12">
        <Skeleton className="mb-6 h-4 w-20" />
        <Skeleton className="mb-3 h-10 w-full" />
        <Skeleton className="mb-6 h-10 w-2/3" />
        <Skeleton className="h-5 w-1/2" />
      </div>
      <div className="container-x">
        <Skeleton className="aspect-[16/9] w-full !rounded-lg" />
      </div>
      <div className="container-x flex max-w-3xl flex-col gap-8 py-12">
        <TextSkeleton lines={5} />
        <TextSkeleton lines={4} />
        <TextSkeleton lines={5} />
      </div>
    </SkeletonPage>
  );
}
