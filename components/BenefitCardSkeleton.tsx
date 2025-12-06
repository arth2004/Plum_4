export default function BenefitCardSkeleton() {
  return (
    <div className="p-6 md:p-7 bg-card/80 rounded-lg border border-border/60 backdrop-blur-sm">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="skeleton h-3 w-16 mb-3 rounded-md"></div>
          <div className="skeleton h-7 w-56 mb-1 rounded-md"></div>
          <div className="skeleton h-3 w-64 rounded-md"></div>
        </div>
        <div className="skeleton h-10 w-10 rounded-lg ml-4"></div>
      </div>

      <div className="skeleton h-3 w-full mb-5 rounded-md"></div>

      <div className="flex items-center justify-between pt-5 border-t border-border/30 mt-4">
        <div className="skeleton h-3 w-20 rounded-md"></div>
        <div className="skeleton h-9 w-28 rounded-md"></div>
      </div>
    </div>
  )
}
