import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { calculateReadingTime } from './reading-time'

export interface BlogPost {
  slug: string
  title: string
  description: string
  content: string
  publishDate: string
  readTime: string
  category: string
  author: string
  keywords: string[]
  published: boolean
  featured: boolean
  excerpt: string
  featuredImage?: string
  featuredImageAlt?: string
  schema?: Record<string, unknown>
}

export interface BlogMetadata {
  title: string
  description: string
  publishDate: string
  readTime: string
  category: string
  author: string
  keywords: string[]
  published: boolean
  featured: boolean
  excerpt: string
  featuredImage?: string
  featuredImageAlt?: string
}

const contentDirectory = path.join(process.cwd(), 'src/content')

export function getAllBlogPosts(): BlogPost[] {
  try {
    const files = fs.readdirSync(contentDirectory)
    const markdownFiles = files.filter(file => file.endsWith('.md'))
    
    const posts = markdownFiles.map(filename => {
      try {
        const filePath = path.join(contentDirectory, filename)
        
        if (!fs.existsSync(filePath)) {
          console.error(`File not found: ${filePath}`)
          return null
        }
        
        const fileContents = fs.readFileSync(filePath, 'utf8')
        const { data, content } = matter(fileContents)
        const frontMatter = data as FrontMatter
        
        // Generate slug from filename, converting to proper URL format
        const slug = generateSlugFromFilename(filename)
        
        // Extract metadata from front matter or content
        const metadata = extractMetadata(content, frontMatter)
        
        return {
          slug,
          ...metadata,
          content
        }
      } catch (error) {
        console.error(`Error processing ${filename}:`, error)
        return null
      }
    }).filter(post => post !== null) as BlogPost[]
    
    // Sort by publish date (newest first)
    return posts.sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime())
  } catch (error) {
    console.error('Error reading blog posts:', error)
    return []
  }
}

function generateSlugFromFilename(filename: string): string {
  // Convert filename to appropriate slug
  return filename.replace('.md', '').toLowerCase().replace(/[^a-z0-9]+/g, '-')
}

export function getBlogPostBySlug(slug: string): BlogPost | null {
  try {
    const allPosts = getAllBlogPosts();
    const post = allPosts.find(p => p.slug === slug);

    if (!post) {
      console.error(`No blog post found for slug: ${slug}`)
      return null
    }

    return post;
  } catch (error) {
    console.error(`Error reading blog post ${slug}:`, error)
    return null
  }
}

interface FrontMatter {
  title?: string
  description?: string
  author?: string
  publishDate?: string
  modifiedDate?: string
  keywords?: string[]
  category?: string
  published?: boolean
  featured?: boolean
  excerpt?: string
  featuredImage?: string
  featuredImageAlt?: string
  [key: string]: unknown
}

function extractMetadata(content: string, frontMatter: FrontMatter): BlogMetadata {
  // Default values
  const defaults = {
    title: '',
    description: '',
    publishDate: '2025-01-18',
    readTime: '8 min read',
    category: 'Education',
    author: 'Riverview Assets Recovery',
    keywords: ['surplus funds', 'florida'],
    published: true,
    featured: true,
    excerpt: '',
    featuredImage: '',
    featuredImageAlt: ''
  }
  
  // Extract title from content (first # heading)
  const titleMatch = content.match(/^# (.+)$/m)
  const title = (typeof frontMatter.title === 'string') ? frontMatter.title : (titleMatch ? titleMatch[1] : defaults.title)

  // Extract meta description
  const metaDescMatch = content.match(/\*\*Meta Description\*\*: (.+)/m)
  const description = (typeof frontMatter.description === 'string') ? frontMatter.description : (metaDescMatch ? metaDescMatch[1] : defaults.description)
  
  // Extract keywords
  const keywordsMatch = content.match(/\*\*Target Keywords\*\*: (.+)/m)
  let keywords = defaults.keywords
  if (frontMatter.keywords) {
    keywords = Array.isArray(frontMatter.keywords) ? frontMatter.keywords : [frontMatter.keywords]
  } else if (keywordsMatch) {
    keywords = keywordsMatch[1].split(',').map(k => k.trim())
  }
  
  // Extract excerpt (first paragraph after introduction or urgent section)
  const lines = content.split('\n')
  let excerpt = defaults.excerpt
  
  // Look for introduction section first
  let startIndex = lines.findIndex(line => line.includes('## Introduction') || line.includes('## ⚠️ URGENT'))
  if (startIndex === -1) {
    // If no introduction, look for the first paragraph after the meta information
    startIndex = lines.findIndex(line => line.includes('---')) + 1
  }
  
  if (startIndex !== -1) {
    for (let i = startIndex + 1; i < lines.length; i++) {
      const line = lines[i].trim()
      if (line && !line.startsWith('#') && !line.startsWith('**') && !line.startsWith('-') && line.length > 50) {
        excerpt = line.substring(0, 200) + '...'
        break
      }
    }
  }
  
  // Determine category based on content
  let category = defaults.category
  if (title.toLowerCase().includes('deadline')) {
    category = 'Tips & Strategies'
  } else if (title.toLowerCase().includes('miami-dade') || title.toLowerCase().includes('county')) {
    category = 'County Guides'
  }
  
  // Determine read time based on content length (using 225 wpm standard)
  const readTime = calculateReadingTime(content)

  // Handle featured images - default to a generic surplus funds image
  let featuredImage = (typeof frontMatter.featuredImage === 'string') ? frontMatter.featuredImage : `/blog/surplus-funds-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.jpg`
  const featuredImageAlt = (typeof frontMatter.featuredImageAlt === 'string') ? frontMatter.featuredImageAlt : `Featured image for ${title}`

  // If no specific image is set, use a default based on category
  if (!frontMatter.featuredImage) {
    if (category === 'County Guides') {
      featuredImage = '/blog/county-courthouse.jpg'
    } else if (category === 'Tips & Strategies') {
      featuredImage = '/blog/deadline-calendar.jpg'
    } else {
      featuredImage = '/blog/surplus-funds-concept.jpg'
    }
  }

  return {
    title,
    description,
    publishDate: (typeof frontMatter.publishDate === 'string') ? frontMatter.publishDate : defaults.publishDate,
    readTime: (typeof frontMatter.readTime === 'string') ? frontMatter.readTime : readTime,
    category: (typeof frontMatter.category === 'string') ? frontMatter.category : category,
    author: (typeof frontMatter.author === 'string') ? frontMatter.author : defaults.author,
    keywords,
    published: frontMatter.published !== false,
    featured: frontMatter.featured !== false,
    excerpt: (typeof frontMatter.excerpt === 'string') ? frontMatter.excerpt : excerpt,
    featuredImage,
    featuredImageAlt
  }
}

export function getFeaturedPosts(): BlogPost[] {
  return getAllBlogPosts().filter(post => post.featured && post.published)
}

export function getPostsByCategory(category: string): BlogPost[] {
  return getAllBlogPosts().filter(post => post.category === category && post.published)
}

export function generateBlogSchema(post: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": post.title,
    "author": {
      "@type": "Organization",
      "name": post.author
    },
    "datePublished": post.publishDate,
    "dateModified": post.publishDate,
    "description": post.description,
    "mainEntity": {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What are surplus funds?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Surplus funds are the excess money left over after a property is sold at a tax deed sale or foreclosure auction for more than what was owed in taxes, liens, mortgage debt, and associated fees."
          }
        }
      ]
    }
  }
}