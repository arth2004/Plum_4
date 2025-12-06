export default function ActionPlanSkeleton() {
  return (
    <div className="space-y-3">
      {[1, 2, 3].map((i) => (
        <div key={i} className="flex gap-4 p-5 bg-muted/50 border border-border/30 rounded-lg">
          <div className="skeleton h-8 w-8 rounded-full flex-shrink-0"></div>
          <div className="flex-1 space-y-2">
            <div className="skeleton h-4 w-3/4 rounded-md"></div>
            <div className="skeleton h-3 w-full rounded-md"></div>
          </div>
        </div>
      ))}
    </div>
  )
}
