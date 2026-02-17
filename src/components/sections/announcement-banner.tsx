"use client"

import { useState, useEffect } from "react"
import { X } from "lucide-react"

const announcements = [
  {
    id: 1,
    emoji: "🎉",
    title: "WE NOW COVER THE WHOLE NATION:",
    message: "Riverview Assets Recovery joined a network of specialized attorneys and recovery specialists. Therefore no matter your state or your situation we can help recover your funds"
  },
  {
    id: 2,
    emoji: "🌟",
    title: "SERVING ALL 50 STATES NATIONWIDE!",
    message: "Don't see your state? Contact us today! We help recover surplus funds across the entire country."
  },
  {
    id: 3,
    emoji: "💰",
    title: "NO UPFRONT FEES",
    message: "We only get paid when you get paid! Risk-free consultation available."
  }
]

export function AnnouncementBanner() {
  const [isVisible, setIsVisible] = useState(true)
  const [shouldAnimate, setShouldAnimate] = useState(false)

  // Start animation 1.5 seconds after component mounts
  useEffect(() => {
    const timer = setTimeout(() => {
      setShouldAnimate(true)
    }, 1500)

    return () => clearTimeout(timer)
  }, [])

  if (!isVisible) return null

  return (
    <div
      className="relative bg-gradient-to-r from-black via-gray-900 to-black text-white overflow-hidden shadow-xl border-b border-gray-700/30"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>

      {/* Scrolling Marquee Container */}
      <div className="relative h-11 sm:h-13 flex items-center">
        <div className={`flex whitespace-nowrap ${shouldAnimate ? 'animate-marquee' : ''}`}>
          {/* Display announcements twice for seamless infinite loop */}
          {announcements.map((announcement) => (
            <div
              key={announcement.id}
              className="flex items-center gap-3 px-12 text-sm sm:text-base font-bold tracking-tight drop-shadow-sm flex-shrink-0"
            >
              <span className="text-2xl flex-shrink-0">{announcement.emoji}</span>
              <span className="text-white font-black uppercase tracking-wider text-shadow flex-shrink-0">
                {announcement.title}
              </span>
              <span className="text-orange-100 font-medium flex-shrink-0">
                {announcement.message}
              </span>
              <span className="mx-6 flex-shrink-0">|</span>
            </div>
          ))}
          {/* Duplicate for seamless loop */}
          {announcements.map((announcement) => (
            <div
              key={`duplicate-${announcement.id}`}
              className="flex items-center gap-3 px-12 text-sm sm:text-base font-bold tracking-tight drop-shadow-sm flex-shrink-0"
            >
              <span className="text-2xl flex-shrink-0">{announcement.emoji}</span>
              <span className="text-white font-black uppercase tracking-wider text-shadow flex-shrink-0">
                {announcement.title}
              </span>
              <span className="text-orange-100 font-medium flex-shrink-0">
                {announcement.message}
              </span>
              <span className="mx-6 flex-shrink-0">|</span>
            </div>
          ))}
        </div>
      </div>

      {/* Close Button */}
      <button
        onClick={() => setIsVisible(false)}
        className="absolute right-3 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-black"
        aria-label="Close announcement"
      >
        <X className="h-5 w-5 text-white drop-shadow-sm" />
      </button>
    </div>
  )
}
