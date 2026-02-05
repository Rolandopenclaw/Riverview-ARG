"use client"

import { Region } from "@/lib/states-data"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { MapPin, Users, Building2, X, SlidersHorizontal } from "lucide-react"
import { useState } from "react"

interface FilterPanelProps {
  selectedRegion: Region | 'All'
  onRegionChange: (region: Region | 'All') => void
  populationRange: [number | null, number | null]
  onPopulationChange: (range: [number | null, number | null]) => void
  countyCountRange: [number | null, number | null]
  onCountyCountChange: (range: [number | null, number | null]) => void
  onClearFilters: () => void
  activeFilterCount: number
  isOpen: boolean
  onToggle: () => void
}

const regions: (Region | 'All')[] = ['All', 'South', 'Midwest', 'Northeast', 'West']

const regionColors: Record<Region, string> = {
  'South': 'bg-success/10 text-success border-success/30 hover:bg-success/20',
  'Midwest': 'bg-primary/10 text-primary border-primary/30 hover:bg-primary/20',
  'Northeast': 'bg-purple-100 text-purple-800 border-purple-300 hover:bg-purple-200',
  'West': 'bg-orange-100 text-orange-800 border-orange-300 hover:bg-orange-200'
}

const populationRanges = [
  { label: 'Under 5M', min: 0, max: 5 },
  { label: '5M - 10M', min: 5, max: 10 },
  { label: '10M - 20M', min: 10, max: 20 },
  { label: 'Over 20M', min: 20, max: null }
]

const countyCountRanges = [
  { label: 'Under 50', min: 0, max: 50 },
  { label: '50 - 100', min: 50, max: 100 },
  { label: '100 - 150', min: 100, max: 150 },
  { label: 'Over 150', min: 150, max: null }
]

export function FilterPanel({
  selectedRegion,
  onRegionChange,
  populationRange,
  onPopulationChange,
  countyCountRange,
  onCountyCountChange,
  onClearFilters,
  activeFilterCount,
  isOpen,
  onToggle
}: FilterPanelProps) {

  const handlePopulationCheck = (checked: boolean, min: number | null, max: number | null) => {
    if (checked) {
      onPopulationChange([min, max])
    } else {
      onPopulationChange([null, null])
    }
  }

  const handleCountyCountCheck = (checked: boolean, min: number | null, max: number | null) => {
    if (checked) {
      onCountyCountChange([min, max])
    } else {
      onCountyCountChange([null, null])
    }
  }

  const isPopulationActive = populationRange[0] !== null || populationRange[1] !== null
  const isCountyCountActive = countyCountRange[0] !== null || countyCountRange[1] !== null

  return (
    <div className="mb-8">
      {/* Filter Header with Toggle */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <SlidersHorizontal className="h-5 w-5 text-gray-600" aria-hidden="true" />
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
            {activeFilterCount > 0 && (
              <p className="text-sm text-gray-500">{activeFilterCount} filter{activeFilterCount !== 1 ? 's' : ''} active</p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          {activeFilterCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearFilters}
              className="text-gray-600 hover:text-gray-900"
            >
              <X className="h-4 w-4 mr-1" />
              Clear all
            </Button>
          )}
          <Button
            variant="outline"
            size="sm"
            onClick={onToggle}
            aria-expanded={isOpen}
            aria-controls="filter-panel-content"
          >
            {isOpen ? 'Hide' : 'Show'}
          </Button>
        </div>
      </div>

      {/* Collapsible Filter Content */}
      {isOpen && (
        <div id="filter-panel-content" className="space-y-6 p-6 bg-white rounded-lg border border-gray-200">
          {/* Region Filter */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <MapPin className="h-4 w-4 text-gray-600" aria-hidden="true" />
              <h4 className="font-medium text-gray-900">Region</h4>
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter states by region">
              {regions.map((region) => (
                <Button
                  key={region}
                  variant={selectedRegion === region ? "default" : "outline"}
                  size="sm"
                  onClick={() => onRegionChange(region)}
                  className={
                    selectedRegion === region
                      ? region === 'All'
                        ? 'bg-gray-900 text-white hover:bg-gray-800'
                        : regionColors[region as Region]
                      : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                  }
                  aria-pressed={selectedRegion === region}
                >
                  {region}
                </Button>
              ))}
            </div>
          </div>

          {/* Population Range Filter */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Users className="h-4 w-4 text-gray-600" aria-hidden="true" />
              <h4 className="font-medium text-gray-900">Population Range</h4>
            </div>
            <div className="space-y-2" role="group" aria-label="Filter states by population">
              {populationRanges.map((range) => {
                const isChecked = isPopulationActive &&
                  populationRange[0] === range.min &&
                  populationRange[1] === range.max

                return (
                  <div key={range.label} className="flex items-center space-x-2">
                    <Checkbox
                      id={`pop-${range.label}`}
                      checked={isChecked}
                      onCheckedChange={(checked) =>
                        handlePopulationCheck(checked === true, range.min, range.max)
                      }
                    />
                    <Label
                      htmlFor={`pop-${range.label}`}
                      className="text-sm text-gray-700 cursor-pointer"
                    >
                      {range.label}
                    </Label>
                  </div>
                )
              })}
            </div>
          </div>

          {/* County Count Filter */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Building2 className="h-4 w-4 text-gray-600" aria-hidden="true" />
              <h4 className="font-medium text-gray-900">Number of Counties</h4>
            </div>
            <div className="space-y-2" role="group" aria-label="Filter states by county count">
              {countyCountRanges.map((range) => {
                const isChecked = isCountyCountActive &&
                  countyCountRange[0] === range.min &&
                  countyCountRange[1] === range.max

                return (
                  <div key={range.label} className="flex items-center space-x-2">
                    <Checkbox
                      id={`county-${range.label}`}
                      checked={isChecked}
                      onCheckedChange={(checked) =>
                        handleCountyCountCheck(checked === true, range.min, range.max)
                      }
                    />
                    <Label
                      htmlFor={`county-${range.label}`}
                      className="text-sm text-gray-700 cursor-pointer"
                    >
                      {range.label}
                    </Label>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
