"use client"

import { useState } from "react"
import { X } from "lucide-react"

export function AnnouncementBanner() {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <div className="relative bg-gradient-to-r from-black via-gray-900 to-black text-white overflow-hidden shadow-xl border-b border-gray-700/30">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>
      <div className="relative h-11 sm:h-13 flex items-center">
        {/* Scrolling Text Container */}
        <div className="absolute inset-0 flex items-center">
          <div className="animate-scroll-banner whitespace-nowrap text-sm sm:text-base font-bold tracking-tight flex items-center gap-12 drop-shadow-sm">
            <span className="flex items-center gap-3">
              <span className="text-2xl">🎉</span> 
              <span className="text-white font-black uppercase tracking-wider text-shadow">
                WE NOW COVER THE WHOLE NATION:
              </span> 
              <span className="text-orange-100 font-medium">
                Riverview Assets Recovery joined a network of specialized attorneys and recovery specialists. Therefore no matter your state or your situation we can help recover your funds
              </span>
            </span>
            <span className="flex items-center gap-3">
              <span className="text-2xl">🎉</span> 
              <span className="text-white font-black uppercase tracking-wider text-shadow">
                WE NOW COVER THE WHOLE NATION:
              </span> 
              <span className="text-orange-100 font-medium">
                Riverview Assets Recovery joined a network of specialized attorneys and recovery specialists. Therefore no matter your state or your situation we can help recover your funds
              </span>
            </span>
            <span className="flex items-center gap-3">
              <span className="text-2xl">🎉</span> 
              <span className="text-white font-black uppercase tracking-wider text-shadow">
                WE NOW COVER THE WHOLE NATION:
              </span> 
              <span className="text-orange-100 font-medium">
                Riverview Assets Recovery joined a network of specialized attorneys and recovery specialists. Now no matter your state or your situation we can help recover your funds
              </span>
            </span>
          </div>
        </div>

        {/* Close Button */}
        <button
          onClick={() => setIsVisible(false)}
          className="absolute right-3 top-1/2 -translate-y-1/2 z-10 p-1.5 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-black"
          aria-label="Close announcement"
        >
          <X className="h-4 w-4 text-white drop-shadow-sm" />
        </button>
      </div>
    </div>
  )
}