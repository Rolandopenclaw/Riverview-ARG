"use client"

import { motion } from "framer-motion"
import { Check, CheckCircle, Sparkles } from "lucide-react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

/**
 * Success Microanimation Component
 *
 * Provides animated success feedback for form submissions and CTA clicks.
 * All animations are 300-500ms to be noticeable but not distracting.
 */

// Variant 1: Checkmark animation for form success
export function CheckmarkSuccess({ size = 64 }: { size?: number }) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      className="relative flex items-center justify-center"
      initial={prefersReducedMotion ? { opacity: 0 } : { scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : {
              type: "spring",
              stiffness: 200,
              damping: 15,
              duration: 0.4,
            }
      }
    >
      <motion.div
        initial={prefersReducedMotion ? {} : { rotate: -90, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : { delay: 0.1, duration: 0.3 }
        }
      >
        <CheckCircle
          size={size}
          className="text-green-500"
          strokeWidth={3}
        />
      </motion.div>
      <motion.div
        initial={prefersReducedMotion ? {} : { pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : { delay: 0.2, duration: 0.3 }
        }
        className="absolute"
      >
        <Check size={size * 0.5} className="text-white" strokeWidth={4} />
      </motion.div>
    </motion.div>
  )
}

// Variant 2: Pulse animation for CTA clicks
export function PulseSuccess({ children }: { children: React.ReactNode }) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      className="relative inline-flex items-center justify-center"
      whileTap={prefersReducedMotion ? {} : { scale: 0.95 }}
    >
      {children}
      {!prefersReducedMotion && (
        <motion.span
          className="absolute inset-0 rounded-lg bg-green-400/30 pointer-events-none"
          initial={{ scale: 0, opacity: 0.8 }}
          animate={{ scale: 1.5, opacity: 0 }}
          transition={{ duration: 0.5 }}
        />
      )}
    </motion.div>
  )
}

// Variant 3: Confetti burst for major successes
export function ConfettiSuccess() {
  const prefersReducedMotion = useReducedMotion()
  const colors = ["#10B981", "#3B82F6", "#F59E0B", "#EF4444", "#8B5CF6"]
  const particles = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    x: 0,
    y: 0,
    color: colors[i % colors.length],
    angle: (i * 30) * (Math.PI / 180),
    velocity: 50 + Math.random() * 50
  }))

  // Don't render confetti at all for reduced motion users
  if (prefersReducedMotion) {
    return null
  }

  return (
    <div className="relative w-full h-full flex items-center justify-center pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute w-2 h-2 rounded-full"
          style={{
            backgroundColor: particle.color,
            boxShadow: `0 0 6px ${particle.color}`
          }}
          initial={{
            x: 0,
            y: 0,
            scale: 1,
            opacity: 1
          }}
          animate={{
            x: Math.cos(particle.angle) * particle.velocity,
            y: Math.sin(particle.angle) * particle.velocity,
            scale: 0,
            opacity: 0
          }}
          transition={{
            duration: 0.5,
            ease: "easeOut"
          }}
        />
      ))}
    </div>
  )
}

// Variant 4: Subtle shimmer for button clicks
export function ShimmerSuccess({ children }: { children: React.ReactNode }) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      className="relative overflow-hidden"
      whileTap={prefersReducedMotion ? {} : { scale: 0.97 }}
    >
      {children}
      {!prefersReducedMotion && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none"
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
        />
      )}
    </motion.div>
  )
}

// Variant 5: Sparkle effect for special interactions
export function SparkleSuccess() {
  const prefersReducedMotion = useReducedMotion()

  if (prefersReducedMotion) {
    return null
  }

  return (
    <div className="relative">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute inset-0 flex items-center justify-center"
          initial={{ scale: 0, rotate: 0, opacity: 1 }}
          animate={{
            scale: [0, 1.5, 0],
            rotate: [0, 180, 360],
            opacity: [1, 0.8, 0]
          }}
          transition={{
            duration: 0.5,
            delay: i * 0.1,
            ease: "easeOut"
          }}
        >
          <Sparkles
            className="text-yellow-400"
            size={16 + i * 8}
            fill="currentColor"
          />
        </motion.div>
      ))}
    </div>
  )
}

// Variant 6: Bounce success for subtle feedback
export function BounceSuccess({ children }: { children: React.ReactNode }) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      whileTap={
        prefersReducedMotion
          ? {}
          : {
              scale: [1, 0.9, 1.05, 1],
              transition: { duration: 0.3 },
            }
      }
    >
      {children}
    </motion.div>
  )
}

// Wrapper component for form success messages
interface FormSuccessProps {
  message: string
  variant?: "checkmark" | "confetti" | "sparkle"
}

export function FormSuccessAnimation({
  message,
  variant = "checkmark"
}: FormSuccessProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      className="flex items-center space-x-3 p-4 bg-green-50 border border-green-200 rounded-lg"
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.3 }}
      role="alert"
    >
      {variant === "checkmark" && <CheckmarkSuccess size={24} />}
      {variant === "confetti" && (
        <div className="relative">
          <CheckmarkSuccess size={24} />
          <ConfettiSuccess />
        </div>
      )}
      {variant === "sparkle" && (
        <div className="relative">
          <CheckmarkSuccess size={24} />
          <SparkleSuccess />
        </div>
      )}
      <motion.p
        className="text-green-800 font-medium"
        initial={prefersReducedMotion ? {} : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={prefersReducedMotion ? { duration: 0 } : { delay: 0.2, duration: 0.3 }}
      >
        {message}
      </motion.p>
    </motion.div>
  )
}

// Button success animation wrapper
interface ButtonSuccessProps {
  children: React.ReactNode
  isSubmitting?: boolean
  variant?: "pulse" | "shimmer" | "bounce"
}

export function ButtonSuccessAnimation({
  children,
  isSubmitting = false,
  variant = "pulse"
}: ButtonSuccessProps) {
  const prefersReducedMotion = useReducedMotion()

  // Don't wrap with motion.button to avoid nesting button elements
  // Instead, wrap with motion.div and apply animations to the div
  const content = (
    <motion.div
      className="relative inline-flex items-center justify-center"
      whileHover={
        prefersReducedMotion || isSubmitting
          ? {}
          : { scale: 1.02 }
      }
      whileTap={
        prefersReducedMotion || isSubmitting
          ? {}
          : { scale: 0.98 }
      }
    >
      {children}
    </motion.div>
  )

  if (variant === "pulse") {
    return <PulseSuccess>{content}</PulseSuccess>
  }
  if (variant === "shimmer") {
    return <ShimmerSuccess>{content}</ShimmerSuccess>
  }
  if (variant === "bounce") {
    return <BounceSuccess>{content}</BounceSuccess>
  }

  return content
}

// Search success animation for state cards
export function SearchSuccess({ children }: { children: React.ReactNode }) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : {
              duration: 0.3,
              ease: "easeOut",
            }
      }
      className="relative"
    >
      {children}
      {!prefersReducedMotion && (
        <motion.div
          className="absolute inset-0 rounded-lg bg-blue-400/20 pointer-events-none"
          initial={{ opacity: 0.5 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        />
      )}
    </motion.div>
  )
}
