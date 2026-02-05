import Link from "next/link"
import { StateData } from "@/lib/states-data"
import { ArrowRight, Users, MapPin } from "lucide-react"
import { highlightText } from "@/lib/text-highlight"
import { SearchSuccess } from "../animations/success-microanimation"
import { trackStateSelection } from "@/lib/ga4"

interface StateCardProps {
  state: StateData
  index?: number
  isHighlighted?: boolean
  searchQuery?: string
}

export function StateCard({ state, index = 0, isHighlighted = false, searchQuery = '' }: StateCardProps) {
  // Apply content-visibility optimization to cards below the fold (after index 3)
  // This improves initial render performance by skipping rendering work for off-screen content
  const isBelowFold = index > 3
  const contentVisibilityStyle = isBelowFold
    ? {
        contentVisibility: 'auto' as const,
        containIntrinsicSize: 'auto 430px' as const, // More accurate height to minimize layout shift
      }
    : {}

  // Highlight matched text if search query is provided
  const displayName = searchQuery ? highlightText(state.name, searchQuery) : state.name
  const displayDescription = searchQuery ? highlightText(state.description, searchQuery) : state.description
  const displayTopCounties = searchQuery
    ? state.topCounties.slice(0, 3).map((county, idx) => (
        <span key={idx}>
          {idx > 0 && ', '}
          {highlightText(county, searchQuery)}
        </span>
      ))
    : state.topCounties.slice(0, 3).join(', ')

  // Show search success animation when there's an active search query
  const showSearchAnimation = searchQuery.length > 0

  const cardContent = (
    <Link
      href={`/states/${state.slug}`}
      className={`group relative bg-white rounded-lg shadow-elevation-md hover:shadow-elevation-xl hover:-translate-y-1 transition-all duration-150 ease-out overflow-hidden border ${
        isHighlighted
          ? "border-blue-500 ring-4 ring-blue-200 shadow-elevation-lg"
          : "border-gray-200 hover:border-blue-500"
      }`}
      style={contentVisibilityStyle}
      aria-label={`${isHighlighted ? "Detected location: " : ""}${state.name} state page`}
      onClick={() => trackStateSelection(state.name, state.abbreviation)}
    >
      {/* Gradient Background Header */}
      <div className={`h-32 bg-gradient-to-br ${state.color} relative overflow-hidden`}>
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-2xl font-bold text-white group-hover:scale-105 transition-transform duration-300 origin-left">
            {typeof displayName === 'string' ? displayName : displayName}
          </h3>
          <p className="text-white/90 text-sm">{state.abbreviation}</p>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <p className="text-gray-600 text-sm line-clamp-2 mb-4 min-h-[40px]">
          {typeof displayDescription === 'string' ? displayDescription : displayDescription}
        </p>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="flex items-center gap-2 text-sm">
            <Users className="h-4 w-4 text-blue-600" aria-hidden="true" />
            <div>
              <p className="font-semibold text-gray-900">{state.population}</p>
              <p className="text-gray-500 text-xs">Population</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <MapPin className="h-4 w-4 text-blue-600" aria-hidden="true" />
            <div>
              <p className="font-semibold text-gray-900">{state.countiesCount}</p>
              <p className="text-gray-500 text-xs">Counties</p>
            </div>
          </div>
        </div>

        {/* Top Counties Preview */}
        <div className="mb-4">
          <p className="text-xs font-semibold text-gray-700 mb-1">Top Counties:</p>
          <p className="text-xs text-gray-600">
            {typeof displayTopCounties === 'string' ? displayTopCounties : displayTopCounties}
            {state.topCounties.length > 3 && "..."}
          </p>
        </div>

        {/* CTA */}
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-blue-600 group-hover:text-blue-700">
            Explore {typeof displayName === 'string' ? displayName : displayName}
          </span>
          <div className="p-1.5 -m-1.5 rounded hover:bg-blue-50 transition-colors">
            <ArrowRight className="h-5 w-5 text-blue-600 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </div>
        </div>
      </div>
    </Link>
  )

  // Wrap with search success animation if there's a search query
  return showSearchAnimation ? (
    <SearchSuccess>{cardContent}</SearchSuccess>
  ) : (
    cardContent
  )
}
