import { RowSkeleton, Skeleton } from "@/components/ui/skeleton";

export default function ExpensesLoading() {
  return (
    <>
      <div className="glass-panel sticky top-0 z-10 flex h-16 items-center border-b px-4 sm:px-6 lg:px-8">
        <Skeleton className="h-6 w-28" />
      </div>
      <main className="flex-1 space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <div className="ledger-card p-5 sm:p-6">
          <Skeleton className="h-3 w-40 mb-3" />
          <Skeleton className="h-9 w-48" />
        </div>
        <Skeleton className="h-10 w-full max-w-xl" />
        <div className="overflow-hidden rounded-[var(--radius-lg)] border border-border">
          {Array.from({ length: 6 }).map((_, i) => (
            <RowSkeleton key={i} />
          ))}
        </div>
      </main>
    </>
  );
}
