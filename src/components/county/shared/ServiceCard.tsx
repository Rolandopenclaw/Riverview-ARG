import { LucideIcon } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

interface ServiceCardProps {
  icon: LucideIcon
  title: string
  description: string
  href: string
  linkText?: string
  className?: string
}

export function ServiceCard({
  icon: Icon,
  title,
  description,
  href,
  linkText = "Learn More",
  className
}: ServiceCardProps) {
  return (
    <article
      className={cn(
        "bg-white rounded-lg p-6 shadow-md transition-all duration-200 hover:-translate-y-1 hover:shadow-xl flex flex-col h-full",
        className
      )}
    >
      <div className="w-14 h-14 p-3 bg-blue-50 rounded-lg text-blue-600 mb-4">
        <Icon className="w-8 h-8" strokeWidth={2} />
      </div>

      <h3 className="text-xl font-bold text-slate-900 mb-2">
        {title}
      </h3>

      <p className="text-sm text-slate-500 leading-relaxed mb-4 flex-1">
        {description}
      </p>

      <Link
        href={href}
        className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-700 font-semibold text-sm transition-colors duration-150"
      >
        {linkText}
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
        </svg>
      </Link>
    </article>
  )
}
