import { Metadata } from "next"
import { generateSEO } from "@/lib/seo"
import { getFeaturedPosts } from "@/lib/blog"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ReadingTime } from "@/components/ui/reading-time"
import { ArrowRight, Calendar } from "lucide-react"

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
                    <ReadingTime readingTime={post.readTime} className="text-gray-500" />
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
                    className={`group block bg-white border border-gray-200 rounded-xl p-8 shadow-sm hover:shadow-lg hover:border-blue-200 hover:-translate-y-1 transition-all duration-150 ease-out flex flex-col ${cardClasses}`}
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