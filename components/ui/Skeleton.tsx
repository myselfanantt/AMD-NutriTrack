export function Skeleton({ className = "" }: { className?: string }) {
  return <div className={`skeleton ${className}`} />;
}

export function MealCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-4 flex gap-4 items-center">
      <Skeleton className="w-12 h-12 rounded-xl flex-shrink-0" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-2/3 rounded-lg" />
        <Skeleton className="h-3 w-1/3 rounded-lg" />
      </div>
      <Skeleton className="w-16 h-6 rounded-full" />
    </div>
  );
}

export function StatCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5 space-y-3">
      <Skeleton className="h-3 w-1/2 rounded-lg" />
      <Skeleton className="h-8 w-1/3 rounded-lg" />
    </div>
  );
}

export function ChartSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4">
      <Skeleton className="h-4 w-1/3 rounded-lg" />
      <Skeleton className="h-48 w-full rounded-xl" />
    </div>
  );
}
