"use client"

import { Region } from "@/lib/states-data"
import { Button } from "@/components/ui/button"
import { MapPin } from "lucide-react"

interface RegionFilterProps {
  selectedRegion: Region | 'All'
  onRegionChange: (region: Region | 'All') => void
}

const regions: (Region | 'All')[] = ['All', 'South', 'Midwest', 'Northeast', 'West']

const regionColors: Record<Region, string> = {
  'South': 'bg-success/10 text-success border-success/30 hover:bg-success/20',
  'Midwest': 'bg-primary/10 text-primary border-primary/30 hover:bg-primary/20',
  'Northeast': 'bg-purple-100 text-purple-800 border-purple-300 hover:bg-purple-200',
  'West': 'bg-orange-100 text-orange-800 border-orange-300 hover:bg-orange-200'
}

export function RegionFilter({ selectedRegion, onRegionChange }: RegionFilterProps) {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-2 mb-3">
        <MapPin className="h-5 w-5 text-gray-600" aria-hidden="true" />
        <h3 className="text-lg font-semibold text-gray-900">Filter by Region</h3>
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
  )
}
