"use client"

import { useEffect, useState, useRef } from "react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

interface AnimatedCounterProps {
  end: number
  duration?: number
  className?: string
  prefix?: string
  suffix?: string
  decimals?: number
}

export function AnimatedCounter({
  end,
  duration = 2000,
  className = "",
  prefix = "",
  suffix = "",
  decimals = 0
}: AnimatedCounterProps) {
  const [count, setCount] = useState(0)
  const hasAnimatedRef = useRef(false)
  const elementRef = useRef<HTMLSpanElement>(null)
  const prefersReducedMotion = useReducedMotion()

  // If user prefers reduced motion, show the final number immediately
  if (prefersReducedMotion) {
    return (
      <span ref={elementRef} className={className}>
        {prefix}{end.toLocaleString("en-US", {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals
        })}{suffix}
      </span>
    )
  }

  useEffect(() => {
    if (hasAnimatedRef.current) return

    const element = elementRef.current
    if (!element) return

    // Function to start animation
    const startAnimation = () => {
      if (hasAnimatedRef.current) return
      hasAnimatedRef.current = true

      let startTime: number | null = null
      let animationFrameId: number

      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime
        const elapsed = currentTime - startTime
        const progress = Math.min(elapsed / duration, 1)

        // Ease-out cubic function for smooth deceleration
        const easeOutCubic = 1 - Math.pow(1 - progress, 3)

        const currentCount = Math.floor(easeOutCubic * end)
        setCount(currentCount)

        if (progress < 1) {
          animationFrameId = requestAnimationFrame(animate)
        } else {
          setCount(end) // Ensure we end exactly at the target
        }
      }

      animationFrameId = requestAnimationFrame(animate)
    }

    // Check if element is already in viewport
    const checkVisibility = () => {
      const rect = element.getBoundingClientRect()
      const isInViewport = rect.top < window.innerHeight && rect.bottom > 0

      if (isInViewport && !hasAnimatedRef.current) {
        // Small delay to ensure smooth animation
        setTimeout(startAnimation, 100)
      }
    }

    // Initial check
    checkVisibility()

    // Set up IntersectionObserver for scroll-triggered animation
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimatedRef.current) {
            startAnimation()
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
      }
    )

    observer.observe(element)

    // Also listen for scroll events as a backup
    window.addEventListener('scroll', checkVisibility, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', checkVisibility)
    }
  }, [end, duration])

  const formatNumber = (num: number) => {
    return num.toLocaleString("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    })
  }

  return (
    <span ref={elementRef} className={className}>
      {prefix}{formatNumber(count)}{suffix}
    </span>
  )
}
