import Link from "next/link"
import { Home, Map, HelpCircle, FileText, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SearchForm } from "@/components/error/search-form"

export default function Custom404() {
  // Popular pages for quick navigation
  const popularPages = [
    { href: "/", label: "Home", icon: Home },
    { href: "/counties", label: "Counties", icon: Map },
    { href: "/how-it-works", label: "How It Works", icon: HelpCircle },
    { href: "/faq", label: "FAQ", icon: FileText },
  ]

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-2xl w-full">
        {/* 404 Error Code */}
        <div className="text-center mb-8">
          <h1 className="text-9xl font-bold text-gray-200 mb-4">404</h1>
          <div className="w-24 h-1.5 bg-gradient-to-r from-blue-600 to-blue-700 mx-auto mb-6 rounded-full"></div>
        </div>

        {/* Error Message */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Page Not Found
          </h2>
          <p className="text-lg text-gray-600 mb-2">
            Sorry, we couldn't find the page you're looking for.
          </p>
          <p className="text-gray-500">
            The page may have been moved, deleted, or there might be a typo in the URL.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-12">
          <SearchForm />
        </div>

        {/* Popular Pages */}
        <div className="mb-12">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">
            Popular Pages
          </h3>
          <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
            {popularPages.map((page) => {
              const Icon = page.icon
              return (
                <Link
                  key={page.href}
                  href={page.href}
                  className="flex items-center gap-2 px-4 py-3 bg-white border border-gray-200 rounded-lg hover:border-primary hover:shadow-md hover:-translate-y-1 transition-all duration-150 ease-out group"
                >
                  <Icon className="h-5 w-5 text-primary group-hover:scale-110 transition-transform" aria-hidden="true" />
                  <span className="text-gray-700 group-hover:text-primary transition-colors font-medium">
                    {page.label}
                  </span>
                </Link>
              )
            })}
          </div>
        </div>

        {/* Sitemap Link */}
        <div className="text-center mb-8">
          <p className="text-gray-600 mb-4">
            Or browse our complete site structure
          </p>
          <Link href="/site-map">
            <Button variant="outline" size="lg" className="group">
              View Sitemap
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>

        {/* Back to Home */}
        <div className="text-center">
          <Link href="/">
            <Button variant="default" size="lg" className="group">
              <Home className="mr-2 h-4 w-4" />
              Back to Home
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>

        {/* Help Text */}
        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500">
            If you believe this is an error, please{" "}
            <Link href="/contact" className="text-primary hover:underline">
              contact us
            </Link>
            {" "}and we'll help you find what you're looking for.
          </p>
        </div>
      </div>
    </div>
  )
}
