import { Metadata } from "next"
import { generateSEO } from "@/lib/seo"
import { getFeaturedPosts } from "@/lib/blog"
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

export default async function BlogPage() {
  // Get dynamic blog posts from content files
  const featuredPosts = getFeaturedPosts()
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

      {/* Blog Stats */}
      <section className="py-12 bg-blue-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-900">{featuredPosts.length}</div>
                <div className="text-sm font-medium text-blue-700">Published Articles</div>
                <div className="text-xs text-blue-600 mt-1">Expert-written guides</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-900">67</div>
                <div className="text-sm font-medium text-blue-700">Florida Counties</div>
                <div className="text-xs text-blue-600 mt-1">Complete coverage</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-900">24/7</div>
                <div className="text-sm font-medium text-blue-700">Free Resources</div>
                <div className="text-xs text-blue-600 mt-1">Always available</div>
              </div>
            </div>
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

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 xl:grid-cols-3">
            {featuredPosts.map((post, index) => {
              const isPublished = post.published
              const isFirstPost = index === 0
              const cardClasses = isFirstPost 
                ? "lg:col-span-2 xl:col-span-1" 
                : ""
              
              const cardContent = (
                <>
                  <div className="flex items-center gap-3 text-sm mb-4">
                    <span className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-3 py-1 rounded-full font-medium">
                      {post.category}
                    </span>
                    <span className="flex items-center text-gray-500">
                      <Clock className="h-4 w-4 mr-1" />
                      {post.readTime}
                    </span>
                  </div>
                  
                  <h3 className={`font-bold text-gray-900 mb-4 leading-tight ${
                    isFirstPost ? 'text-2xl lg:text-3xl' : 'text-xl'
                  }`}>
                    {post.title}
                  </h3>
                  
                  <p className={`text-gray-600 mb-6 leading-relaxed ${
                    isFirstPost ? 'text-lg line-clamp-4' : 'line-clamp-3'
                  }`}>
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between mt-auto">
                    <div className="flex items-center text-sm text-gray-500">
                      <Calendar className="h-4 w-4 mr-1" />
                      {new Date(post.publishDate).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric', 
                        year: 'numeric' 
                      })}
                    </div>
                    <span className={`inline-flex items-center text-sm font-semibold ${
                      isPublished 
                        ? 'text-blue-600 hover:text-blue-800' 
                        : 'text-gray-500'
                    }`}>
                      {isPublished ? (
                        <>
                          Read Article 
                          <ArrowRight className="ml-1 h-4 w-4" />
                        </>
                      ) : (
                        'Coming Soon'
                      )}
                    </span>
                  </div>
                </>
              )
              
              if (isPublished) {
                return (
                  <Link 
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className={`group block bg-white border border-gray-200 rounded-xl p-8 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-200 flex flex-col ${cardClasses}`}
                  >
                    {cardContent}
                  </Link>
                )
              }
              
              return (
                <article 
                  key={post.slug}
                  className={`bg-white border border-gray-200 rounded-xl p-8 shadow-sm flex flex-col ${cardClasses}`}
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
            {categories.map((category) => {
              // Count actual published posts in each category
              const publishedInCategory = featuredPosts.filter(post => post.category === category.name && post.published).length
              
              return (
                <div key={category.name} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-bold text-gray-900">{category.name}</h3>
                    <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-2 py-1 rounded-full">
                      {publishedInCategory > 0 ? publishedInCategory : category.count}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-4 leading-relaxed">{category.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">
                      {publishedInCategory > 0 
                        ? `${publishedInCategory} published` 
                        : `${category.count} planned`
                      }
                    </span>
                    <span className={`text-sm font-medium ${
                      publishedInCategory > 0 ? 'text-green-600' : 'text-blue-600'
                    }`}>
                      {publishedInCategory > 0 ? 'Available Now' : 'Coming Soon'}
                    </span>
                  </div>
                </div>
              )
            })}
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

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-4xl font-bold text-white mb-6 leading-tight">
              Ready to Recover Your Surplus Funds?
            </h2>
            <p className="text-xl text-blue-100 mb-10 leading-relaxed">
              Don&apos;t let strict deadlines cost you thousands. Our expert team has recovered millions 
              for Florida property owners. Get your free eligibility check today.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Button size="lg" variant="cta" asChild className="w-full sm:w-auto">
                <Link href="/eligibility-checker">
                  Check Your Eligibility Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="phone" asChild className="w-full sm:w-auto">
                <Link href="tel:+1-813-444-4241">
                  Call (813) 444-4241
                </Link>
              </Button>
            </div>
            
            <p className="text-sm text-blue-200 mt-6">
              Free consultation • No upfront fees • 91% success rate
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}