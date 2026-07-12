import { CardSkeleton, RowSkeleton, Skeleton } from "@/components/ui/skeleton";

export default function DashboardLoading() {
  return (
    <>
      <div className="glass-panel sticky top-0 z-10 flex h-16 items-center justify-between border-b px-4 sm:px-6 lg:px-8">
        <Skeleton className="h-6 w-32" />
        <Skeleton className="h-9 w-32 rounded-full" />
      </div>
      <main className="flex-1 space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <CardSkeleton />
          <CardSkeleton />
          <CardSkeleton />
        </div>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <CardSkeleton />
          <CardSkeleton />
          <CardSkeleton />
          <CardSkeleton />
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="ledger-card p-5 sm:p-6 lg:col-span-2">
            <Skeleton className="h-4 w-40 mb-4" />
            {Array.from({ length: 5 }).map((_, i) => (
              <RowSkeleton key={i} />
            ))}
          </div>
          <div className="space-y-6">
            <CardSkeleton />
            <CardSkeleton />
          </div>
        </div>
      </main>
    </>
  );
}
