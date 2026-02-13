import { cn } from "@/lib/utils"

interface DeadlineCardProps {
  title: string
  description: string
  variant?: "default" | "urgent"
  className?: string
}

export function DeadlineCard({
  title,
  description,
  variant = "default",
  className
}: DeadlineCardProps) {
  const isUrgent = variant === "urgent"

  return (
    <article
      className={cn(
        "bg-white border-2 border-red-200 rounded-lg p-6 text-center transition-colors duration-200 hover:border-red-600",
        isUrgent && "bg-red-50 border-red-600",
        className
      )}
    >
      <h3
        className={cn(
          "text-lg font-bold text-slate-900 mb-2",
          isUrgent && "text-red-800"
        )}
      >
        {title}
      </h3>
      <p
        className={cn(
          "text-sm text-slate-500 leading-snug",
          isUrgent && "text-red-800"
        )}
      >
        {description}
      </p>
    </article>
  )
}
