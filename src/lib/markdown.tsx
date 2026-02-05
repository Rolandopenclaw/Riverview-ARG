import React from 'react'

// Improved markdown formatter for blog content
export function formatMarkdownContent(content: string): React.ReactNode[] {
  const lines = content.split('\n')
  const elements: React.ReactNode[] = []
  let currentIndex = 0

  while (currentIndex < lines.length) {
    const line = lines[currentIndex].trim()

    // Skip empty lines
    if (!line) {
      currentIndex++
      continue
    }

    // Skip main title (handled separately)
    if (line.startsWith('# ')) {
      currentIndex++
      continue
    }

    // Skip internal metadata sections (for backend use only)
    if (line.includes('**Meta Description**:') ||
        line.includes('**Target Keywords**:') ||
        line.includes('**YouTube Video Title**:') ||
        line.includes('**Google Business Post Title**:')) {
      currentIndex++
      continue
    }

    // Stop processing at Schema Markup Implementation section
    if (line.includes('Schema Markup Implementation')) {
      break
    }
    
    // Handle H2 headers
    if (line.startsWith('## ')) {
      const headerText = line.replace('## ', '')
      elements.push(
        <h2 key={currentIndex} className="text-2xl font-bold text-gray-900 mt-12 mb-6 scroll-mt-[100px]" id={createAnchor(headerText)}>
          {formatBoldText(headerText)}
        </h2>
      )
      currentIndex++
      continue
    }

    // Handle H3 headers
    if (line.startsWith('### ')) {
      const headerText = line.replace('### ', '')
      elements.push(
        <h3 key={currentIndex} className="text-xl font-bold text-gray-900 mt-10 mb-4 scroll-mt-[100px]" id={createAnchor(headerText)}>
          {formatBoldText(headerText)}
        </h3>
      )
      currentIndex++
      continue
    }
    
    // Handle horizontal rules
    if (line === '---') {
      elements.push(
        <hr key={currentIndex} className="my-8 border-gray-200" />
      )
      currentIndex++
      continue
    }
    
    // Handle unordered lists
    if (line.startsWith('- ')) {
      const { listItems, nextIndex } = extractList(lines, currentIndex, '- ')
      elements.push(
        <ul key={currentIndex} className="mb-6 pl-6 list-disc space-y-2">
          {listItems.map((item, idx) => (
            <li key={idx} className="text-gray-700 leading-relaxed">
              {formatBoldText(item)}
            </li>
          ))}
        </ul>
      )
      currentIndex = nextIndex
      continue
    }
    
    // Handle ordered lists
    if (/^\d+\.\s/.test(line)) {
      const { listItems, nextIndex } = extractList(lines, currentIndex, /^\d+\.\s/)
      elements.push(
        <ol key={currentIndex} className="mb-6 pl-6 list-decimal space-y-2">
          {listItems.map((item, idx) => (
            <li key={idx} className="text-gray-700 leading-relaxed">
              {formatBoldText(item)}
            </li>
          ))}
        </ol>
      )
      currentIndex = nextIndex
      continue
    }
    
    // Handle special example blocks (Real Example, case studies, etc.)
    if (line.includes('Real Example') || line.includes('Consider this actual case')) {
      const { content: exampleContent, nextIndex } = extractSpecialBlock(lines, currentIndex)
      elements.push(
        <div key={currentIndex} className="mb-8 p-6 bg-blue-50 border-l-4 border-blue-400 rounded-lg">
          <h4 className="text-lg font-bold text-blue-900 mb-4">Real Example</h4>
          <div className="space-y-3">
            {exampleContent.map((item, idx) => (
              <p key={idx} className="text-blue-800 font-medium">
                {formatBoldText(item)}
              </p>
            ))}
          </div>
        </div>
      )
      currentIndex = nextIndex
      continue
    }
    
    // Handle FAQ sections and myth/reality blocks
    if (line.includes('**Reality**:') || line.includes('**Created when**:') || 
        line.includes('**Governed by**:') || line.includes('**Key characteristics**:')) {
      const { content: blockContent, nextIndex } = extractDefinitionBlock(lines, currentIndex)
      elements.push(
        <div key={currentIndex} className="mb-6 p-4 bg-gray-50 rounded-lg">
          {blockContent.map((item, idx) => (
            <div key={idx} className="mb-3 last:mb-0">
              {formatDefinitionText(item)}
            </div>
          ))}
        </div>
      )
      currentIndex = nextIndex
      continue
    }
    
    // Handle regular paragraphs
    const { content: paragraphContent, nextIndex } = extractParagraph(lines, currentIndex)
    if (paragraphContent.trim()) {
      elements.push(
        <p key={currentIndex} className="text-gray-700 leading-relaxed mb-6">
          {formatBoldText(paragraphContent)}
        </p>
      )
    }
    currentIndex = nextIndex
  }

  return elements
}

// Helper function to format bold text
function formatBoldText(text: string): React.ReactNode {
  const parts = text.split(/(\*\*.*?\*\*)/g)
  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={index}>{part.slice(2, -2)}</strong>
    }
    return part
  })
}

// Helper function to create anchor links for headers
function createAnchor(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

// Extract list items
function extractList(lines: string[], startIndex: number, pattern: string | RegExp): { listItems: string[], nextIndex: number } {
  const listItems: string[] = []
  let currentIndex = startIndex
  
  while (currentIndex < lines.length) {
    const line = lines[currentIndex].trim()
    
    if (!line) {
      currentIndex++
      continue
    }
    
    const isMatch = typeof pattern === 'string' 
      ? line.startsWith(pattern)
      : pattern.test(line)
    
    if (isMatch) {
      const item = typeof pattern === 'string' 
        ? line.replace(pattern, '').trim()
        : line.replace(pattern, '').trim()
      listItems.push(item)
      currentIndex++
    } else {
      break
    }
  }
  
  return { listItems, nextIndex: currentIndex }
}

// Extract special blocks like examples
function extractSpecialBlock(lines: string[], startIndex: number): { content: string[], nextIndex: number } {
  const content: string[] = []
  let currentIndex = startIndex
  
  while (currentIndex < lines.length) {
    const line = lines[currentIndex].trim()
    
    if (!line) {
      currentIndex++
      if (content.length > 0) break // End block on empty line if we have content
      continue
    }
    
    if (line.startsWith('##') && currentIndex > startIndex) {
      break // Stop at next header
    }
    
    content.push(line)
    currentIndex++
  }
  
  return { content, nextIndex: currentIndex }
}

// Extract definition blocks (Reality/Created when, etc.)
function extractDefinitionBlock(lines: string[], startIndex: number): { content: string[], nextIndex: number } {
  const content: string[] = []
  let currentIndex = startIndex
  
  while (currentIndex < lines.length) {
    const line = lines[currentIndex].trim()
    
    if (!line) {
      currentIndex++
      if (content.length > 0) break
      continue
    }
    
    if (line.startsWith('##') && currentIndex > startIndex) {
      break
    }
    
    content.push(line)
    currentIndex++
  }
  
  return { content, nextIndex: currentIndex }
}

// Extract regular paragraphs
function extractParagraph(lines: string[], startIndex: number): { content: string, nextIndex: number } {
  let content = ''
  let currentIndex = startIndex
  
  while (currentIndex < lines.length) {
    const line = lines[currentIndex].trim()
    
    if (!line) {
      currentIndex++
      if (content) break
      continue
    }
    
    if (line.startsWith('#') || line.startsWith('- ') || /^\d+\.\s/.test(line) || line === '---') {
      break
    }
    
    content += (content ? ' ' : '') + line
    currentIndex++
  }
  
  return { content, nextIndex: currentIndex }
}

// Format definition text with special styling
function formatDefinitionText(text: string): React.ReactNode {
  if (text.includes('**') && text.includes(':**')) {
    const [term, ...descParts] = text.split(': ')
    const description = descParts.join(': ')
    return (
      <p className="text-gray-700 leading-relaxed">
        <span className="font-bold text-gray-900">{term.replace(/\*\*/g, '')}:</span>{' '}
        {formatBoldText(description)}
      </p>
    )
  }
  
  return (
    <p className="text-gray-700 leading-relaxed">
      {formatBoldText(text)}
    </p>
  )
}

// Generate table of contents from content
export function generateTableOfContents(content: string): { id: string, title: string, level: number }[] {
  const lines = content.split('\n')
  const toc: { id: string, title: string, level: number }[] = []

  for (const line of lines) {
    const trimmed = line.trim()

    // Skip internal metadata sections
    if (trimmed.includes('**Meta Description**:') ||
        trimmed.includes('**Target Keywords**:') ||
        trimmed.includes('**YouTube Video Title**:') ||
        trimmed.includes('**Google Business Post Title**:')) {
      continue
    }

    // Stop processing at Schema Markup Implementation section
    if (trimmed.includes('Schema Markup Implementation')) {
      break
    }

    if (trimmed.startsWith('## ')) {
      const title = trimmed.replace('## ', '')
      toc.push({
        id: createAnchor(title),
        title,
        level: 2
      })
    } else if (trimmed.startsWith('### ')) {
      const title = trimmed.replace('### ', '')
      toc.push({
        id: createAnchor(title),
        title,
        level: 3
      })
    }
  }

  return toc
}