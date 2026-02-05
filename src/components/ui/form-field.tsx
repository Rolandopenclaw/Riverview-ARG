"use client"

import { ReactNode, forwardRef } from "react"
import { CheckCircle2, AlertCircle, HelpCircle } from "lucide-react"
import { cn } from "@/lib/utils"

export interface FormFieldProps {
  id: string
  label: string
  error?: string
  isValid?: boolean | null
  hint?: string
  required?: boolean
  children: ReactNode
  className?: string
}

export const FormField = forwardRef<HTMLDivElement, FormFieldProps>(
  ({ id, label, error, isValid, hint, required, children, className }, ref) => {
    const showError = !!error
    const showSuccess = isValid === true && !error

    return (
      <div ref={ref} className={cn("space-y-2", className)}>
        {/* Label */}
        <label
          htmlFor={id}
          className={cn(
            "block text-sm font-medium transition-colors",
            showError ? "text-red-700" : "text-gray-700"
          )}
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>

        {/* Input Container */}
        <div className="relative">
          {children}

          {/* Status Icon */}
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
            {showError && (
              <AlertCircle
                className="h-5 w-5 text-red-500 animate-in fade-in zoom-in duration-200"
                aria-hidden="true"
              />
            )}
            {showSuccess && (
              <CheckCircle2
                className="h-5 w-5 text-green-500 animate-in fade-in zoom-in duration-200"
                aria-hidden="true"
              />
            )}
          </div>
        </div>

        {/* Hint or Error Message */}
        <div className="min-h-[20px]">
          {showError ? (
            <p
              id={`${id}-error`}
              className="text-sm text-red-600 flex items-start animate-in slide-in-from-top-1 duration-200"
              role="alert"
              aria-live="polite"
            >
              <AlertCircle className="h-4 w-4 mr-1 mt-0.5 flex-shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </p>
          ) : hint ? (
            <p
              id={`${id}-hint`}
              className={cn(
                "text-sm flex items-start",
                showSuccess ? "text-green-600" : "text-gray-500"
              )}
            >
              {showSuccess ? (
                <CheckCircle2 className="h-4 w-4 mr-1 mt-0.5 flex-shrink-0" aria-hidden="true" />
              ) : (
                <HelpCircle className="h-4 w-4 mr-1 mt-0.5 flex-shrink-0" aria-hidden="true" />
              )}
              <span>{hint}</span>
            </p>
          ) : null}
        </div>
      </div>
    )
  }
)

FormField.displayName = "FormField"

// Input component with built-in styling
export interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean
  hasIcon?: boolean
}

export const FormInput = forwardRef<HTMLInputElement, FormInputProps>(
  ({ error, hasIcon, className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          "w-full px-4 py-3 border rounded-lg outline-none transition-all",
          "focus:ring-2 focus:ring-offset-0",
          "placeholder:text-gray-400",
          hasIcon && "pr-12",
          error
            ? "border-red-300 focus:border-red-500 focus:ring-red-200 bg-red-50"
            : "border-gray-300 focus:border-blue-500 focus:ring-blue-200 bg-white",
          className
        )}
        aria-invalid={error}
        {...props}
      />
    )
  }
)

FormInput.displayName = "FormInput"

// Textarea component with built-in styling
export interface FormTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean
}

export const FormTextarea = forwardRef<HTMLTextAreaElement, FormTextareaProps>(
  ({ error, className, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(
          "w-full px-4 py-3 border rounded-lg outline-none transition-all resize-none",
          "focus:ring-2 focus:ring-offset-0",
          "placeholder:text-gray-400",
          error
            ? "border-red-300 focus:border-red-500 focus:ring-red-200 bg-red-50"
            : "border-gray-300 focus:border-blue-500 focus:ring-blue-200 bg-white",
          className
        )}
        aria-invalid={error}
        {...props}
      />
    )
  }
)

FormTextarea.displayName = "FormTextarea"

// Icon wrapper for inputs with icons
export interface FormInputIconProps {
  children: ReactNode
  className?: string
}

export const FormInputIcon = ({ children, className }: FormInputIconProps) => {
  return (
    <div className={cn("absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400", className)}>
      {children}
    </div>
  )
}
