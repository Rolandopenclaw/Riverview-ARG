export function StateCardSkeleton() {
  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
      {/* Gradient Background Header Skeleton with Shimmer */}
      <div className="h-32 shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] relative">
        <div className="absolute bottom-4 left-4 right-4">
          <div className="h-7 bg-gray-300 rounded w-32 mb-2 shimmer bg-gradient-to-r from-gray-300 via-gray-200 to-gray-300 bg-[length:200%_100%]" />
          <div className="h-4 bg-gray-300 rounded w-16 shimmer bg-gradient-to-r from-gray-300 via-gray-200 to-gray-300 bg-[length:200%_100%]" />
        </div>
      </div>

      {/* Content Skeleton */}
      <div className="p-5">
        {/* Description Skeleton */}
        <div className="space-y-2 mb-4">
          <div className="h-4 rounded w-full shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%]" />
          <div className="h-4 rounded w-3/4 shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%]" />
        </div>

        {/* Stats Skeleton */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%]" />
            <div className="flex-1">
              <div className="h-4 rounded w-16 mb-1 shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%]" />
              <div className="h-3 rounded w-20 shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%]" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%]" />
            <div className="flex-1">
              <div className="h-4 rounded w-16 mb-1 shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%]" />
              <div className="h-3 rounded w-20 shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%]" />
            </div>
          </div>
        </div>

        {/* Top Counties Skeleton */}
        <div className="mb-4">
          <div className="h-3 rounded w-20 mb-2 shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%]" />
          <div className="h-3 rounded w-full shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%]" />
        </div>

        {/* CTA Skeleton */}
        <div className="flex items-center justify-between">
          <div className="h-4 rounded w-28 shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%]" />
          <div className="h-4 w-4 rounded shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%]" />
        </div>
      </div>
    </div>
  )
}
