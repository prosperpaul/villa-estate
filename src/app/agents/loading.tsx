import { Skeleton, SkeletonPage } from "@/components/Skeleton";

// Shown instantly while the agents directory loads: heading, search, list of agents
export default function Loading() {
  return (
    <SkeletonPage>
      <div className="container-x max-w-[1100px] pb-16 pt-10">
        <Skeleton className="mb-3 h-10 w-2/3 max-w-md" />
        <Skeleton className="mb-8 h-5 w-1/2 max-w-sm" />
        <Skeleton className="mb-8 h-12 w-full" />
        <div className="flex flex-col gap-4">
          {Array.from({ length: 5 }, (_, i) => (
            <div key={i} className="flex items-center gap-4 rounded-lg border border-border p-4">
              <Skeleton className="h-16 w-16 shrink-0 !rounded-full" />
              <div className="flex flex-1 flex-col gap-2">
                <Skeleton className="h-5 w-1/3" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </SkeletonPage>
  );
}
