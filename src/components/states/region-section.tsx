"use client"

import { useState } from "react"
import { Region } from "@/lib/states-data"
import { Button } from "@/components/ui/button"
import { ChevronDown, ChevronUp } from "lucide-react"

interface RegionSectionProps {
  region: Region
  stateCount: number
  isCollapsed: boolean
  onToggle: () => void
}

const regionInfo: Record<Region, { description: string; color: string }> = {
  'South': {
    description: 'Southern states with warm climates and diverse recovery procedures',
    color: 'from-success to-success-hover'
  },
  'Midwest': {
    description: 'Midwestern states with established surplus recovery processes',
    color: 'from-primary to-primary-hover'
  },
  'Northeast': {
    description: 'Northeastern states with unique county-level procedures',
    color: 'from-purple-600 to-purple-800'
  },
  'West': {
    description: 'Western states with varying timelines and requirements',
    color: 'from-orange-600 to-orange-800'
  }
}

export function RegionSection({ region, stateCount, isCollapsed, onToggle }: RegionSectionProps) {
  const info = regionInfo[region]

  return (
    <div className="mb-8">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg hover:from-gray-100 hover:to-gray-150 transition-colors border border-gray-200"
        aria-expanded={!isCollapsed}
        aria-controls={`region-${region.toLowerCase()}-content`}
      >
        <div className="flex items-center gap-3">
          <div className={`h-10 w-10 rounded-lg bg-gradient-to-br ${info.color} flex items-center justify-center`}>
            <span className="text-white font-bold text-lg">
              {region.charAt(0)}
            </span>
          </div>
          <div className="text-left">
            <h3 className="text-xl font-bold text-gray-900">{region}</h3>
            <p className="text-sm text-gray-600">
              {stateCount} {stateCount === 1 ? 'State' : 'States'} • {info.description}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500 hidden sm:inline">
            {isCollapsed ? 'Show' : 'Hide'}
          </span>
          {isCollapsed ? (
            <ChevronDown className="h-5 w-5 text-gray-600" aria-hidden="true" />
          ) : (
            <ChevronUp className="h-5 w-5 text-gray-600" aria-hidden="true" />
          )}
        </div>
      </button>
    </div>
  )
}
