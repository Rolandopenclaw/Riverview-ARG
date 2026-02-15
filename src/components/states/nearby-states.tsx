import { StateData } from "@/lib/states-data"
import { MapPin } from "lucide-react"
import Link from "next/link"

interface NearbyStatesProps {
  states: StateData[]
}

export function NearbyStates({ states }: NearbyStatesProps) {
  if (!states || states.length === 0) {
    return null
  }

  return (
    <section className="py-16 sm:py-24 bg-gray-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-4">
            Nearby States We Also Serve
          </h2>
          <p className="text-gray-600 mb-8">
            We also provide surplus funds recovery services in these geographically adjacent states.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {states.map((state) => (
              <Link
                key={state.id}
                href={`/states/${state.slug}`}
                className="group bg-white rounded-lg shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-150 ease-out overflow-hidden border border-gray-200 hover:border-blue-500"
              >
                <div className={`h-24 bg-gradient-to-br ${state.color} relative`}>
                  <div className="absolute inset-0 bg-black/40 pointer-events-none" aria-hidden="true"></div>
                  <div className="absolute bottom-3 left-4">
                    <h3 className="text-xl font-bold text-white group-hover:text-blue-100 transition-colors">
                      {state.name}
                    </h3>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                    <MapPin className="h-4 w-4 text-blue-600 flex-shrink-0" />
                    <span className="font-medium">{state.countiesCount} Counties</span>
                  </div>
                  <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                    {state.description}
                  </p>
                  <div className="flex items-center text-sm font-medium text-blue-600 group-hover:text-blue-700">
                    Learn more
                    <svg
                      className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
