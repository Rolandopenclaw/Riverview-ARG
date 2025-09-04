import { Metadata } from "next"
import { generateSEO } from "@/lib/seo"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Calendar, Clock } from "lucide-react"

export const metadata: Metadata = generateSEO({
  title: "Surplus Funds Recovery Blog - Expert Insights & Florida Property News",
  description: "Expert insights on surplus funds recovery, Florida foreclosure laws, tax deed sales, and property auction news. Learn from our experienced team of recovery specialists.",
  path: "/blog",
  keywords: [
    "surplus funds blog",
    "florida foreclosure news",
    "tax deed sale insights",
    "property recovery blog",
    "surplus funds recovery tips"
  ]
})

// Featured blog posts - will be dynamic when CMS is added
const featuredPosts = [
  {
    title: "What Are Surplus Funds in Florida? Complete Guide for Property Owners (2025)",
    excerpt: "Learn what surplus funds are in Florida, how they're created, and how property owners can recover thousands of dollars from tax deed sales and foreclosure auctions.",
    slug: "what-are-surplus-funds-florida",
    category: "Education",
    readTime: "12 min read",
    publishDate: "January 18, 2025",
    featured: true,
    published: true
  },
  {
    title: "5 Common Mistakes That Cost Property Owners Thousands in Surplus Recovery",
    excerpt: "Learn the critical errors that prevent successful surplus fund recovery and how to avoid them when filing your claim in Florida.",
    slug: "5-surplus-recovery-mistakes-florida",
    category: "Tips & Strategies", 
    readTime: "6 min read",
    publishDate: "Coming Soon",
    featured: true
  },
  {
    title: "Florida County Spotlight: Miami-Dade Surplus Recovery Process",
    excerpt: "An in-depth look at surplus fund recovery procedures in Miami-Dade County, including specific requirements, timelines, and local contacts.",
    slug: "miami-dade-surplus-recovery-process",
    category: "County Guides",
    readTime: "10 min read", 
    publishDate: "Coming Soon",
    featured: true
  }
]

const upcomingPosts = [
  {
    title: "Tax Deed vs Foreclosure Sales: Understanding the Difference",
    category: "Education",
    status: "In Development"
  },
  {
    title: "How Technology is Changing Surplus Funds Recovery",
    category: "Industry News",
    status: "In Development"
  },
  {
    title: "Case Study: $47,000 Recovery in Pinellas County",
    category: "Success Stories",
    status: "In Development"
  },
  {
    title: "Avoiding Surplus Recovery Scams: Red Flags to Watch For", 
    category: "Consumer Protection",
    status: "In Development"
  },
  {
    title: "Florida Foreclosure Laws: What Property Owners Need to Know",
    category: "Legal Insights",
    status: "In Development"
  }
]

const categories = [
  { name: "Education", count: 8, description: "Learn the basics of surplus recovery" },
  { name: "County Guides", count: 22, description: "Florida county-specific procedures" },
  { name: "Success Stories", count: 5, description: "Real client recovery cases" },
  { name: "Legal Insights", count: 4, description: "Florida law and procedure updates" },
  { name: "Tips & Strategies", count: 6, description: "Expert advice for property owners" },
  { name: "Industry News", count: 3, description: "Latest trends and developments" }
]

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Surplus Funds Recovery Blog
            </h1>
            <p className="mt-6 text-lg leading-8 text-blue-100">
              Expert insights, Florida property news, and practical guidance for surplus funds recovery. 
              Stay informed with the latest updates from our experienced recovery specialists.
            </p>
          </div>
        </div>
      </section>

      {/* Coming Soon Notice */}
      <section className="py-12 bg-blue-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold text-blue-900 mb-4">Blog Content Coming Soon!</h2>
            <p className="text-blue-800 mb-6">
              We&apos;re developing comprehensive content to help Florida property owners understand and navigate 
              the surplus funds recovery process. Our blog will feature expert insights, county-specific guides, 
              and real success stories.
            </p>
            <Button asChild variant="cta">
              <Link href="/eligibility-checker">
                Check Your Eligibility Now
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Posts Preview */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Featured Articles
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              In-depth guides and expert insights on surplus funds recovery in Florida.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {featuredPosts.map((post) => {
              const isPublished = post.published
              const cardContent = (
                <>
                  <div className="flex items-center gap-2 text-sm text-blue-600 mb-3">
                    <span className="bg-blue-100 px-2 py-1 rounded-full">{post.category}</span>
                    <span className="text-gray-500">•</span>
                    <span className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {post.readTime}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-sm text-gray-500">
                      <Calendar className="h-4 w-4 mr-1" />
                      {post.publishDate}
                    </div>
                    <span className={`text-sm font-medium ${isPublished ? 'text-green-600' : 'text-blue-600'}`}>
                      {isPublished ? 'Read Article' : 'Coming Soon'}
                    </span>
                  </div>
                </>
              )
              
              if (isPublished) {
                return (
                  <Link 
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="block bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow"
                  >
                    {cardContent}
                  </Link>
                )
              }
              
              return (
                <article 
                  key={post.slug}
                  className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm"
                >
                  {cardContent}
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Blog Categories
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Explore content organized by topic to find exactly what you need.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <div key={category.name} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{category.name}</h3>
                <p className="text-gray-600 mb-3">{category.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">{category.count} articles planned</span>
                  <span className="text-sm text-blue-600">Coming Soon</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Content */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Upcoming Articles
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Here&apos;s what we&apos;re working on to help you succeed with surplus recovery.
            </p>
          </div>

          <div className="space-y-4">
            {upcomingPosts.map((post, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h3 className="font-medium text-gray-900">{post.title}</h3>
                  <span className="text-sm text-blue-600">{post.category}</span>
                </div>
                <span className="text-sm text-gray-500 bg-gray-200 px-3 py-1 rounded-full">
                  {post.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 bg-blue-900">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-white mb-6">
              Stay Updated on Surplus Recovery News
            </h2>
            <p className="text-blue-100 mb-8">
              Be the first to know when we publish new articles, guides, and updates about surplus funds recovery in Florida.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="cta" asChild>
                <Link href="/contact">
                  Get Notified When We Launch
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="phone" asChild>
                <Link href="/eligibility-checker">
                  Check Eligibility Now
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}