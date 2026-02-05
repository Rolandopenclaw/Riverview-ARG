"use client"

import { useState, useCallback, useEffect } from "react"
import { z } from "zod"

export interface FieldError {
  message: string
  path: string[]
}

export interface ValidationResult {
  isValid: boolean
  errors: Record<string, string>
}

export interface UseFormValidationOptions<T> {
  schema: z.ZodSchema<T>
  initialValues: T
  validateOn?: "change" | "blur" | "submit"
  onError?: (errors: Record<string, string>) => void
}

export function useFormValidation<T extends Record<string, any>>({
  schema,
  initialValues,
  validateOn = "blur",
  onError
}: UseFormValidationOptions<T>) {
  const [values, setValues] = useState<T>(initialValues)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [isValid, setIsValid] = useState(false)

  // Validate a single field
  const validateField = useCallback((field: keyof T, value: any): string | null => {
    try {
      // Validate only this field using the schema
      const fieldSchema = z.object({
        [field as string]: schema.shape[field as string]
      })

      fieldSchema.parse({ [field]: value })
      return null
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldError = error.issues.find((e: any) => e.path[0] === field)
        if (fieldError) {
          return formatErrorMessage(fieldError)
        }
      }
      return "Invalid value"
    }
  }, [schema])

  // Validate all fields
  const validateAll = useCallback((): ValidationResult => {
    try {
      schema.parse(values)
      setErrors({})
      setIsValid(true)
      return { isValid: true, errors: {} }
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Record<string, string> = {}
        error.issues.forEach((err: any) => {
          const field = err.path[0] as string
          newErrors[field] = formatErrorMessage(err)
        })
        setErrors(newErrors)
        setIsValid(false)
        onError?.(newErrors)
        return { isValid: false, errors: newErrors }
      }
      return { isValid: false, errors: {} }
    }
  }, [schema, values, onError])

  // Handle field value change
  const handleChange = useCallback((field: keyof T) => (value: any) => {
    setValues(prev => ({ ...prev, [field]: value }))

    // Validate on change if configured
    if (validateOn === "change" && touched[field as string]) {
      const error = validateField(field, value)
      setErrors(prev => {
        if (error) {
          return { ...prev, [field as string]: error }
        } else {
          const newErrors = { ...prev }
          delete newErrors[field as string]
          return newErrors
        }
      })
    }
  }, [validateOn, touched, validateField])

  // Handle field blur
  const handleBlur = useCallback((field: keyof T) => () => {
    setTouched(prev => ({ ...prev, [field as string]: true }))

    // Validate on blur
    if (validateOn === "blur" || validateOn === "change") {
      const error = validateField(field, values[field as string])
      setErrors(prev => {
        if (error) {
          return { ...prev, [field as string]: error }
        } else {
          const newErrors = { ...prev }
          delete newErrors[field as string]
          return newErrors
        }
      })
    }
  }, [validateOn, validateField, values])

  // Check if a field is valid (has been touched and has no error)
  const isFieldValid = useCallback((field: keyof T): boolean | null => {
    if (!touched[field as string]) return null
    return !errors[field as string]
  }, [touched, errors])

  // Check if a field has an error
  const getFieldError = useCallback((field: keyof T): string | undefined => {
    return errors[field as string]
  }, [errors])

  // Reset form to initial values
  const reset = useCallback(() => {
    setValues(initialValues)
    setErrors({})
    setTouched({})
    setIsValid(false)
  }, [initialValues])

  // Manually set a field value
  const setFieldValue = useCallback((field: keyof T, value: any) => {
    setValues(prev => ({ ...prev, [field]: value }))
  }, [])

  return {
    values,
    errors,
    touched,
    isValid,
    handleChange,
    handleBlur,
    validateAll,
    validateField,
    isFieldValid,
    getFieldError,
    reset,
    setFieldValue,
    setValues
  }
}

// Format Zod error messages to be more user-friendly
function formatErrorMessage(error: z.ZodErrorIssue): string {
  const { message, code } = error

  switch (code) {
    case z.ZodIssueCode.invalid_type:
      if (error.expected === "string") {
        return "This field is required"
      }
      return `Expected ${error.expected}, received ${error.received}`

    case z.ZodIssueCode.too_small:
      if (error.type === "string") {
        const min = error.minimum ?? 0
        return `Must be at least ${min} character${min !== 1 ? "s" : ""}`
      }
      if (error.type === "number") {
        const min = error.minimum ?? 0
        return `Must be at least ${min}`
      }
      return message

    case z.ZodIssueCode.too_big:
      if (error.type === "string") {
        const max = error.maximum ?? 0
        return `Must be no more than ${max} character${max !== 1 ? "s" : ""}`
      }
      if (error.type === "number") {
        const max = error.maximum ?? 0
        return `Must be no more than ${max}`
      }
      return message

    case z.ZodIssueCode.invalid_string:
      if (error.validation === "email") {
        return "Please enter a valid email address"
      }
      if (error.validation === "url") {
        return "Please enter a valid URL"
      }
      if (error.validation === "uuid") {
        return "Please enter a valid UUID"
      }
      if (typeof error.validation === "object" && "startsWith" in error.validation) {
        return `Must start with "${error.validation.startsWith}"`
      }
      return message

    case z.ZodIssueCode.invalid_date:
      return "Please enter a valid date"

    case z.ZodIssueCode.custom:
      return message

    default:
      return "Invalid value"
  }
}
