import Link from "next/link"
import { cn } from "@/lib/utils"

interface CountyPillLinkProps {
  name: string
  slug: string
  stateCode?: string
  className?: string
}

export function CountyPillLink({
  name,
  slug,
  stateCode,
  className
}: CountyPillLinkProps) {
  const href = stateCode
    ? `/${stateCode.toLowerCase()}/counties/${slug}`
    : `/counties/${slug}`

  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-1 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium transition-all duration-200 hover:bg-blue-200 hover:-translate-y-0.5",
        className
      )}
    >
      <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
      <span>{name}</span>
    </Link>
  )
}
