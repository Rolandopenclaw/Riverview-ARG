import { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ReadingTime } from "@/components/ui/reading-time"
import { ArrowLeft, Phone, Calendar } from "lucide-react"
import { generateSEO, generateArticleSchema, generateBreadcrumbSchema } from "@/lib/seo"
import { getBlogPostBySlug, getAllBlogPosts } from "@/lib/blog"
import { formatMarkdownContent, generateTableOfContents } from "@/lib/markdown"
import { BlogLayout } from "@/components/blog/blog-layout"
import { StickyTableOfContents } from "@/components/blog/sticky-table-of-contents"
import { BlogSidebar } from "@/components/blog/blog-sidebar"
import { ScrollToTopButton } from "@/components/blog/scroll-to-top-button"


// Generate metadata for the blog post
export async function generateMetadata({ 
  params 
}: { 
  params: { slug: string } 
}): Promise<Metadata> {
  const post = getBlogPostBySlug(params.slug)
  
  if (!post) {
    return {
      title: "Blog Post Not Found",
      description: "The requested blog post could not be found."
    }
  }

  return generateSEO({
    title: post.title,
    description: post.description,
    path: `/blog/${params.slug}`,
    keywords: post.keywords,
    type: "article",
    publishDate: post.publishDate,
    author: post.author,
    category: post.category,
    readTime: post.readTime
  })
}

// Generate static params for static generation
export function generateStaticParams() {
  const posts = getAllBlogPosts()
  return posts.map((post) => ({
    slug: post.slug,
  }))
}

export default function BlogPost({ params }: { params: { slug: string } }) {
  const post = getBlogPostBySlug(params.slug)
  
  if (!post) {
    notFound()
  }

  // Generate table of contents
  const tableOfContents = generateTableOfContents(post.content)
  
  // Format the content using the improved markdown formatter
  const formattedContent = formatMarkdownContent(post.content)

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://riverviewassetsrecoverygroup.com"
  const articleSchema = generateArticleSchema({
    headline: post.title,
    description: post.description,
    author: post.author,
    publishDate: post.publishDate,
    url: `${baseUrl}/blog/${params.slug}`,
    category: post.category,
    keywords: post.keywords,
    readTime: post.readTime
  })

  // Feature #20: Generate breadcrumb schema for blog posts
  const breadcrumbSchema = generateBreadcrumbSchema({
    blogTitle: "Blog",
    blogUrl: "/blog",
    category: post.category,
    categoryUrl: post.category ? `/blog/category/${post.category.toLowerCase().replace(/\s+/g, '-')}` : undefined,
    articleTitle: post.title,
    articleUrl: `/blog/${params.slug}`
  })

  return (
    <>
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Header Navigation */}
      <div className="bg-gray-50 py-4">
        <div className="mx-auto max-w-7xl px-6">
          <Link
            href="/blog"
            className="flex items-center text-blue-600 hover:text-blue-800 font-medium"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Blog
          </Link>
        </div>
      </div>

      {/* Article Header */}
      <header className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-6">
            <span className="inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-800">
              {post.category}
            </span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl mb-6">
            {post.title}
          </h1>

          <div className="flex items-center gap-6 text-sm text-gray-600">
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-2" />
              {new Date(post.publishDate).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </div>
            <ReadingTime readingTime={post.readTime} />
            <div>
              By {post.author}
            </div>
          </div>

          <p className="text-xl text-gray-600 mt-6 leading-relaxed">
            {post.description}
          </p>
        </div>
      </header>

      {/* Blog Layout with Three Columns */}
      <BlogLayout
        tableOfContents={
          <StickyTableOfContents items={tableOfContents} />
        }
        sidebar={<BlogSidebar />}
      >
        <div className="prose prose-lg max-w-none">
          {formattedContent}
        </div>

        {/* Call to Action */}
        <div className="mt-16 p-8 bg-blue-50 rounded-lg">
          <h2 className="text-2xl font-bold text-blue-900 mb-4">
            Think You May Be Owed Surplus Funds?
          </h2>
          <p className="text-blue-800 mb-6">
            Don{"'"}t wait - strict deadlines apply. Get a free eligibility check to see if you have
            unclaimed surplus funds from a tax deed sale or foreclosure auction.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" asChild>
              <Link href="/eligibility-checker">
                Check Your Eligibility Free
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="tel:+1-813-444-4241" className="flex items-center">
                <Phone className="h-4 w-4 mr-2" />
                Call (813) 444-4241
              </Link>
            </Button>
          </div>
        </div>

        {/* Related Articles */}
        <section className="mt-16 pt-16 border-t border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Related Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link href="/services/surplus-recovery" className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-150 ease-out border border-gray-200">
              <h3 className="font-bold text-gray-900 mb-2">Our Surplus Recovery Services</h3>
              <p className="text-gray-600">Learn about our professional surplus fund recovery services across all 67 Florida counties.</p>
            </Link>
            <Link href="/counties" className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-150 ease-out border border-gray-200">
              <h3 className="font-bold text-gray-900 mb-2">Florida County Information</h3>
              <p className="text-gray-600">Find specific information about surplus fund procedures in your Florida county.</p>
            </Link>
          </div>
        </section>
      </BlogLayout>

      {/* Scroll to Top Button - Only appears on blog content pages */}
      <ScrollToTopButton />
    </>
  )
}