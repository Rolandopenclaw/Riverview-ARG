/**
 * Reading Time Utility
 *
 * Calculates estimated reading time for content based on word count.
 * Uses a standard reading speed of 200-250 words per minute.
 */

/**
 * Calculate reading time from text content
 * @param content - The text content to calculate reading time for
 * @param wordsPerMinute - Reading speed (default: 225 wpm, middle of 200-250 range)
 * @returns Formatted reading time string (e.g., "5 min read")
 */
export function calculateReadingTime(
  content: string,
  wordsPerMinute: number = 225
): string {
  // Remove extra whitespace and split into words
  const words = content.trim().split(/\s+/).filter(word => word.length > 0)

  // Calculate word count
  const wordCount = words.length

  // Calculate reading time in minutes (rounded up)
  const minutes = Math.ceil(wordCount / wordsPerMinute)

  // Handle edge case: very short content
  if (minutes < 1) {
    return "1 min read"
  }

  return `${minutes} min read`
}

/**
 * Calculate reading time from word count directly
 * @param wordCount - The number of words in the content
 * @param wordsPerMinute - Reading speed (default: 225 wpm)
 * @returns Formatted reading time string
 */
export function calculateReadingTimeFromWordCount(
  wordCount: number,
  wordsPerMinute: number = 225
): string {
  const minutes = Math.ceil(wordCount / wordsPerMinute)

  if (minutes < 1) {
    return "1 min read"
  }

  return `${minutes} min read`
}

/**
 * Extract plain text from HTML/markdown content
 * Useful for calculating reading time from formatted content
 * @param htmlContent - HTML or markdown content
 * @returns Plain text without tags
 */
export function extractTextFromContent(htmlContent: string): string {
  // Remove HTML tags
  let text = htmlContent.replace(/<[^>]*>/g, ' ')

  // Remove markdown syntax
  text = text.replace(/#{1,6}\s/g, '') // Headers
  text = text.replace(/\*\*([^*]+)\*\*/g, '$1') // Bold
  text = text.replace(/\*([^*]+)\*/g, '$1') // Italic
  text = text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // Links
  text = text.replace(/`([^`]+)`/g, '$1') // Code

  // Clean up extra whitespace
  return text.replace(/\s+/g, ' ').trim()
}
