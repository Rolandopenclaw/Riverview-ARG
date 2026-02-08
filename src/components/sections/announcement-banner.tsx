"use client"

import { useState, useEffect, useCallback } from "react"
import { X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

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

const ROTATION_INTERVAL = 6000 // 6 seconds per message

export function AnnouncementBanner() {
  const [isVisible, setIsVisible] = useState(true)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const nextAnnouncement = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % announcements.length)
  }, [])

  useEffect(() => {
    if (!isVisible || isPaused) return

    const interval = setInterval(() => {
      nextAnnouncement()
    }, ROTATION_INTERVAL)

    return () => clearInterval(interval)
  }, [isVisible, isPaused, nextAnnouncement])

  if (!isVisible) return null

  const currentAnnouncement = announcements[currentIndex]

  return (
    <div
      className="relative bg-gradient-to-r from-black via-gray-900 to-black text-white overflow-hidden shadow-xl border-b border-gray-700/30"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>
      <div className="relative h-11 sm:h-13 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentAnnouncement.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="flex items-center gap-3 px-12 text-sm sm:text-base font-bold tracking-tight drop-shadow-sm"
          >
            <span className="text-2xl flex-shrink-0">{currentAnnouncement.emoji}</span>
            <span className="text-white font-black uppercase tracking-wider text-shadow flex-shrink-0">
              {currentAnnouncement.title}
            </span>
            <span className="text-orange-100 font-medium">
              {currentAnnouncement.message}
            </span>
          </motion.div>
        </AnimatePresence>

        {/* Close Button */}
        <button
          onClick={() => setIsVisible(false)}
          className="absolute right-3 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-black"
          aria-label="Close announcement"
        >
          <X className="h-5 w-5 text-white drop-shadow-sm" />
        </button>
      </div>

      {/* Progress indicator - dots at bottom */}
      <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex gap-1.5">
        {announcements.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`h-1 rounded-full transition-all duration-300 ${
              idx === currentIndex
                ? "w-6 bg-white/80"
                : "w-1.5 bg-white/30 hover:bg-white/50"
            }`}
            aria-label={`Go to announcement ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  )
}