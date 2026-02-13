import { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface StatCardProps {
  icon: LucideIcon
  value: string
  label: string
  trend?: React.ReactNode
  variant?: "default" | "clerk"
  className?: string
}

export function StatCard({
  icon: Icon,
  value,
  label,
  trend,
  variant = "default",
  className
}: StatCardProps) {
  const isClerk = variant === "clerk"

  return (
    <div
      className={cn(
        "bg-white rounded-xl p-6 shadow-lg text-center transition-transform duration-200 hover:-translate-y-1 hover:shadow-xl",
        isClerk && "clerk-card",
        className
      )}
    >
      <div
        className={cn(
          "w-12 h-12 mx-auto mb-4 p-3 rounded-lg",
          !isClerk && "bg-emerald-50 text-emerald-600",
          isClerk && "bg-blue-50 text-blue-600"
        )}
      >
        <Icon className="w-6 h-6" strokeWidth={2} />
      </div>

      <div
        className={cn(
          "text-4xl font-bold text-slate-900 leading-none mb-1 tracking-tight",
          isClerk && "clerk-name text-xl leading-tight"
        )}
      >
        {value}
      </div>

      <div
        className={cn(
          "text-sm text-slate-500 font-medium mb-3",
          isClerk && "clerk-name-detail text-lg font-semibold text-slate-900 leading-snug"
        )}
      >
        {label}
      </div>

      {trend && (
        <div className="inline-flex items-center gap-1 text-sm text-emerald-600 font-semibold">
          {trend}
        </div>
      )}
    </div>
  )
}
