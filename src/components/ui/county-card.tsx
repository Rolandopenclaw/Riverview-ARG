import Link from "next/link"
import { MapPin } from "lucide-react"

export interface CountyCardProps {
  name: string
  slug: string
  description: string
}

export function CountyCard({ name, slug, description }: CountyCardProps) {
  return (
    <Link href={`/counties/${slug}`} className="county-card">
      <div className="county-card__name">
        <MapPin className="county-card__icon" aria-hidden="true" />
        <span>{name}</span>
      </div>
      <p className="county-card__description">{description}</p>
    </Link>
  )
}
