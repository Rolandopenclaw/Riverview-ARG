import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Phone, CheckCircle, MapPin, FileText, Clock, DollarSign } from "lucide-react"

export function BlogSidebar() {
  return (
    <aside role="complementary" aria-label="Blog sidebar" className="space-y-6">
      {/* Primary CTA */}
      <div className="sticky top-24">
        <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-lg p-6 shadow-lg">
          <div className="flex items-center mb-4">
            <CheckCircle className="h-6 w-6 text-blue-200 mr-3" aria-hidden="true" />
            <h3 className="text-lg font-bold">Free Eligibility Check</h3>
          </div>
          <p className="text-blue-100 mb-6 text-sm leading-relaxed">
            Don&apos;t wait - strict deadlines apply. Get a free eligibility check to see if you have
            unclaimed surplus funds from a tax deed sale or foreclosure auction.
          </p>
          <div className="space-y-3">
            <Button size="lg" variant="secondary" className="w-full" asChild>
              <Link href="/eligibility-checker">
                Check Your Eligibility Free
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full bg-transparent border-blue-200 text-blue-100 hover:bg-blue-600 hover:text-white"
              asChild
            >
              <Link href="tel:+1-813-444-4241" className="flex items-center justify-center">
                <Phone className="h-4 w-4 mr-2" aria-hidden="true" />
                Call (813) 444-4241
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
        <h4 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wide">
          Why Choose Us
        </h4>
        <div className="space-y-4">
          <div className="flex items-start">
            <DollarSign className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" aria-hidden="true" />
            <div>
              <p className="text-sm font-medium text-gray-900">No Upfront Fees</p>
              <p className="text-xs text-gray-600">We only get paid when you do</p>
            </div>
          </div>
          <div className="flex items-start">
            <Clock className="h-5 w-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" aria-hidden="true" />
            <div>
              <p className="text-sm font-medium text-gray-900">Fast Processing</p>
              <p className="text-xs text-gray-600">Most cases resolved in 60-90 days</p>
            </div>
          </div>
          <div className="flex items-start">
            <MapPin className="h-5 w-5 text-orange-600 mr-3 mt-0.5 flex-shrink-0" aria-hidden="true" />
            <div>
              <p className="text-sm font-medium text-gray-900">All 67 Counties</p>
              <p className="text-xs text-gray-600">Serving entire state of Florida</p>
            </div>
          </div>
        </div>
      </div>

      {/* Related Resources */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
        <h4 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wide">
          Related Resources
        </h4>
        <div className="space-y-3">
          <Link
            href="/services/surplus-recovery"
            className="flex items-center text-sm text-gray-600 hover:text-blue-600 transition-colors"
          >
            <FileText className="h-4 w-4 mr-3 flex-shrink-0" aria-hidden="true" />
            Our Recovery Services
          </Link>
          <Link
            href="/states/florida/counties"
            className="flex items-center text-sm text-gray-600 hover:text-blue-600 transition-colors"
          >
            <MapPin className="h-4 w-4 mr-3 flex-shrink-0" aria-hidden="true" />
            Florida County Guide
          </Link>
          <Link
            href="/blog"
            className="flex items-center text-sm text-gray-600 hover:text-blue-600 transition-colors"
          >
            <FileText className="h-4 w-4 mr-3 flex-shrink-0" aria-hidden="true" />
            All Blog Articles
          </Link>
        </div>
      </div>

      {/* County-Specific Links */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
        <h4 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wide">
          Popular Counties
        </h4>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <Link href="/states/florida/counties/miami-dade" className="text-gray-600 hover:text-blue-600 transition-colors">
            Miami-Dade
          </Link>
          <Link href="/states/florida/counties/broward" className="text-gray-600 hover:text-blue-600 transition-colors">
            Broward
          </Link>
          <Link href="/states/florida/counties/palm-beach" className="text-gray-600 hover:text-blue-600 transition-colors">
            Palm Beach
          </Link>
          <Link href="/states/florida/counties/hillsborough" className="text-gray-600 hover:text-blue-600 transition-colors">
            Hillsborough
          </Link>
          <Link href="/states/florida/counties/orange" className="text-gray-600 hover:text-blue-600 transition-colors">
            Orange
          </Link>
          <Link href="/states/florida/counties/pinellas" className="text-gray-600 hover:text-blue-600 transition-colors">
            Pinellas
          </Link>
        </div>
        <Link
          href="/states/florida/counties"
          className="inline-flex items-center text-xs text-blue-600 hover:text-blue-800 font-medium mt-3"
        >
          View All Counties →
        </Link>
      </div>

      {/* Social Proof */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
        <h4 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wide">
          Client Success
        </h4>
        <div className="text-center">
          <div className="text-2xl font-bold text-blue-600 mb-1">$2.3M+</div>
          <div className="text-xs text-gray-600 mb-4">Recovered for Florida families</div>
          <div className="flex items-center justify-center text-yellow-500 mb-2" aria-hidden="true">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <p className="text-xs text-gray-600">Based on 150+ recovered cases</p>
        </div>
      </div>
    </aside>
  )
}