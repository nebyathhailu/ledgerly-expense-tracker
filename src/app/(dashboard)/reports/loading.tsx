import { ChartSkeleton, Skeleton } from "@/components/ui/skeleton";

export default function ReportsLoading() {
  return (
    <>
      <div className="glass-panel sticky top-0 z-10 flex h-16 items-center justify-between border-b px-4 sm:px-6 lg:px-8">
        <Skeleton className="h-6 w-24" />
        <Skeleton className="h-9 w-32 rounded-full" />
      </div>
      <main className="flex-1 space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ChartSkeleton />
          </div>
          <ChartSkeleton />
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <ChartSkeleton />
          <ChartSkeleton />
          <ChartSkeleton />
        </div>
      </main>
    </>
  );
}
