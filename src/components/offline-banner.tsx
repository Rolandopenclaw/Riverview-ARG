'use client'

import { useEffect, useState } from 'react'
import { WifiOff, Wifi, X } from 'lucide-react'

export function OfflineBanner() {
  const [isOnline, setIsOnline] = useState(true)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    // Set initial state
    setIsOnline(navigator.onLine)

    // Add event listeners for online/offline status
    const handleOnline = () => {
      setIsOnline(true)
      setDismissed(false)
    }

    const handleOffline = () => {
      setIsOnline(false)
      setDismissed(false)
    }

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    // Cleanup event listeners on unmount
    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  // Don't show banner if online or dismissed
  if (isOnline || dismissed) {
    return null
  }

  return (
    <div
      className="fixed top-0 left-0 right-0 z-50 bg-amber-600 text-white px-4 py-3 shadow-lg"
      role="alert"
      aria-live="polite"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <WifiOff className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
          <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-2">
            <span className="font-semibold">You're offline</span>
            <span className="hidden sm:inline text-amber-100">•</span>
            <span className="text-sm text-amber-100">
              Some features may not work properly
            </span>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => window.location.reload()}
            className="text-sm font-medium hover:text-amber-100 transition-colors focus:outline-none focus:underline"
          >
            Retry
          </button>
          <button
            onClick={() => setDismissed(true)}
            className="text-amber-100 hover:text-white transition-colors focus:outline-none"
            aria-label="Dismiss offline notification"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  )
}
