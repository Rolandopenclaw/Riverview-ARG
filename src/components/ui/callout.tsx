import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Info, AlertTriangle, CheckCircle } from "lucide-react"

import { cn } from "@/lib/utils"

const calloutVariants = cva(
  "my-6 flex gap-3 rounded-lg border p-4 transition-all duration-300",
  {
    variants: {
      variant: {
        info: "border-blue-200 bg-blue-50 text-blue-900 dark:border-blue-900/50 dark:bg-blue-950/50 dark:text-blue-100",
        warning: "border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/50 dark:text-amber-100",
        success: "border-green-200 bg-green-50 text-green-900 dark:border-green-900/50 dark:bg-green-950/50 dark:text-green-100",
      },
    },
    defaultVariants: {
      variant: "info",
    },
  }
)

const iconMap = {
  info: Info,
  warning: AlertTriangle,
  success: CheckCircle,
}

export interface CalloutProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof calloutVariants> {
  title?: string
  icon?: boolean
}

const Callout = React.forwardRef<HTMLDivElement, CalloutProps>(
  ({ className, variant = "info", title, icon = true, children, ...props }, ref) => {
    const Icon = iconMap[variant || "info"]

    return (
      <div
        ref={ref}
        className={cn(calloutVariants({ variant }), className)}
        role="alert"
        {...props}
      >
        {icon && (
          <Icon
            className={cn(
              "h-5 w-5 flex-shrink-0 mt-0.5",
              variant === "info" && "text-blue-600 dark:text-blue-400",
              variant === "warning" && "text-amber-600 dark:text-amber-400",
              variant === "success" && "text-green-600 dark:text-green-400"
            )}
            aria-hidden="true"
          />
        )}
        <div className="flex-1 space-y-2">
          {title && (
            <div className="font-semibold text-sm">
              {title}
            </div>
          )}
          <div className="text-sm leading-relaxed">
            {children}
          </div>
        </div>
      </div>
    )
  }
)
Callout.displayName = "Callout"

export { Callout, calloutVariants }
