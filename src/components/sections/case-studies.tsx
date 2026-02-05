"use client"

import { DollarSign, MapPin, Calendar, ArrowRight, Clock, FileText, CheckCircle } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export interface CaseStudy {
  id: string
  title: string
  clientName: string
  county: string
  state: string
  amountRecovered: string
  propertyType: string
  timeline: string
  story: string
  challenge: string
  solution: string
  result: string
  image: string
  date: string
  tags: string[]
}

const caseStudies: CaseStudy[] = [
  {
    id: "miami-dade-surplus",
    title: "Miami-Dade County Tax Deed Surplus Recovery",
    clientName: "Margaret Rodriguez",
    county: "Miami-Dade County",
    state: "Florida",
    amountRecovered: "$28,500",
    propertyType: "Single Family Home",
    timeline: "75 days",
    date: "January 2025",
    story: "Margaret inherited her mother's home in Miami but fell behind on property taxes during a difficult divorce. The county sold the property at a tax deed sale, leaving Margaret devastated and believing she had lost everything.",
    challenge: "The tax deed sale had occurred 18 months prior, approaching Florida's statute of limitations. Margaret had relocated to another state and was unaware of her rights to surplus funds. Multiple other recovery companies had contacted her, but she was skeptical of their legitimacy.",
    solution: "Riverview Assets Recovery conducted thorough research to verify the surplus amount and Margaret's heirship status. We provided transparent documentation, connected her with the county clerk's office directly, and offered a contingency-based agreement with no upfront costs.",
    result: "We successfully navigated the complex Florida surplus recovery process, filing all necessary claims and documentation. Margaret received her full surplus of $28,500 within 75 days, which she used to secure a new apartment for her family.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop",
    tags: ["Tax Deed Sale", "Heirship Claim", "Quick Recovery"]
  },
  {
    id: "harris-texas-foreclosure",
    title: "Harris County Foreclosure Surplus Recovery",
    clientName: "James and Sarah Mitchell",
    county: "Harris County",
    state: "Texas",
    amountRecovered: "$42,750",
    propertyType: "Residential Property",
    timeline: "90 days",
    date: "December 2024",
    story: "The Mitchells lost their Houston home to foreclosure during James's extended unemployment. They relocated to Dallas for work and assumed the foreclosure was the end of the story.",
    challenge: "Texas foreclosure surplus laws are particularly complex, with strict filing deadlines and multiple creditor claims. The surplus amount was contested by the mortgage lender, and the Mitchells had limited documentation from the foreclosure sale.",
    solution: "Our team worked directly with the Harris County clerk and foreclosure trustee to establish the Mitchells' priority claim. We negotiated with the lender's representatives and compiled comprehensive evidence of their ownership interest.",
    result: "After intensive advocacy, the Mitchells received $42,750 in surplus funds—far more than they expected. They used the funds to pay off debts and establish an emergency savings fund for their family.",
    image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800&h=600&fit=crop",
    tags: ["Foreclosure", "Married Couple", "Contested Claim"]
  },
  {
    id: "maricopa-arizona-surplus",
    title: "Maricopa County Tax Lien Surplus Recovery",
    clientName: "Robert Chen",
    county: "Maricopa County",
    state: "Arizona",
    amountRecovered: "$19,200",
    propertyType: "Investment Property",
    timeline: "60 days",
    date: "November 2024",
    story: "Robert, a real estate investor, lost a Phoenix rental property to a tax lien sale. He believed the property's equity was completely wiped out and never considered that surplus funds might exist.",
    challenge: "As an investor, Robert faced more scrutiny than owner-occupants. The tax lien purchaser contested the surplus calculation, and Arizona required detailed documentation of Robert's financial interest in the property.",
    solution: "We demonstrated that Robert had clear legal title at the time of the tax lien sale and that the sale proceeds significantly exceeded the tax debt. Our team's experience with investment property claims was crucial in overcoming the objections.",
    result: "Robert recovered $19,200, which he reinvested in a new rental property. He's since referred three other investors to our services after his successful recovery.",
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&h=600&fit=crop",
    tags: ["Tax Lien", "Investment Property", "Investor Client"]
  },
  {
    id: "clark-nevada-foreclosure",
    title: "Clark County Foreclosure Surplus Recovery",
    clientName: "Linda Martinez",
    county: "Clark County",
    state: "Nevada",
    amountRecovered: "$35,600",
    propertyType: "Condominium",
    timeline: "105 days",
    date: "October 2024",
    story: "Linda's Las Vegas condominium went into foreclosure after she was hospitalized for three months with COVID-19 and fell behind on payments. The foreclosure occurred while she was still recovering.",
    challenge: "Linda's health crisis had left her with significant medical debt, making timing critical. The HOA also claimed a portion of the surplus for unpaid dues, and Nevada's foreclosure surplus process involved multiple court hearings.",
    solution: "Riverview Assets Recovery expedited the claim process, working with the court to establish Linda's hardship status. We negotiated a reduced settlement with the HOA to maximize her recovery.",
    result: "Linda received $35,600, which allowed her to pay off critical medical bills and relocate to be closer to family for support during her continued recovery.",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop",
    tags: ["Foreclosure", "Medical Hardship", "HOA Claim"]
  },
  {
    id: " Broward-florida-heirs",
    title: "Broward County Heirship Surplus Recovery",
    clientName: "Williams Family Estate",
    county: "Broward County",
    state: "Florida",
    amountRecovered: "$51,300",
    propertyType: "Family Home",
    timeline: "120 days",
    date: "September 2024",
    story: "After their father's passing, the Williams siblings discovered his Fort Lauderdale home had been sold for back taxes. None of the three siblings lived in Florida, and they were unaware of the tax deed sale until months later.",
    challenge: "Establishing heirship across three siblings living in different states required extensive documentation. The property had changed hands multiple times since the tax deed sale, complicating the claim. The surplus amount was significant, attracting multiple recovery companies.",
    solution: "We helped the Williams family compile certified death certificates, wills, and probate documents from three states. Our team communicated with all siblings remotely and provided transparent fee structures that beat competitors' offers.",
    result: "The Williams family split $51,300 in surplus funds, with each sibling receiving over $17,000. They used their portions to pay for their children's education and make home improvements.",
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&h=600&fit=crop",
    tags: ["Tax Deed Sale", "Multiple Heirs", "Out-of-State"]
  }
]

interface CaseStudiesProps {
  className?: string
}

export function CaseStudies({ className = "" }: CaseStudiesProps) {
  return (
    <section
      className={`py-16 sm:py-24 bg-gradient-to-br from-blue-50 to-indigo-50 ${className}`}
      aria-labelledby="case-studies-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center mb-16">
          <h2
            id="case-studies-heading"
            className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl"
          >
            Real Success Stories
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Detailed case studies showing how we've helped clients recover their surplus funds. Every case is unique, but our commitment to maximizing your recovery never changes.
          </p>
        </div>

        {/* Mobile: Horizontal scrollable case studies */}
        <div className="sm:hidden">
          <div
            className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
            role="list"
            aria-label="Case studies"
          >
            {caseStudies.map((caseStudy) => (
              <div
                key={caseStudy.id}
                className="flex-none w-[85vw] max-w-[400px] snap-center"
                role="listitem"
              >
                <CaseStudyCard caseStudy={caseStudy} />
              </div>
            ))}
          </div>
        </div>

        {/* Desktop: Grid layout */}
        <div
          className="hidden sm:grid sm:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8"
          role="list"
          aria-label="Case studies"
        >
          {caseStudies.map((caseStudy) => (
            <div
              key={caseStudy.id}
              role="listitem"
              className="flex"
            >
              <CaseStudyCard caseStudy={caseStudy} />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-white rounded-xl p-8 shadow-lg border border-blue-200">
            <div className="flex items-center gap-3">
              <CheckCircle className="h-8 w-8 text-green-600 flex-shrink-0" aria-hidden="true" />
              <div className="text-left">
                <p className="font-semibold text-gray-900">
                  Think You Might Have Surplus Funds?
                </p>
                <p className="text-sm text-gray-600">
                  We offer free eligibility checks with no obligation
                </p>
              </div>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Check Your Eligibility
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

interface CaseStudyCardProps {
  caseStudy: CaseStudy
}

function CaseStudyCard({ caseStudy }: CaseStudyCardProps) {
  return (
    <article className="group bg-white rounded-xl overflow-hidden shadow-lg border border-gray-200 h-full flex flex-col hover:shadow-2xl hover:-translate-y-1 transition-all duration-150 ease-out">
      {/* Image */}
      <div className="relative h-48 bg-gray-200 overflow-hidden">
        <Image
          src={caseStudy.image}
          alt={`Property image for ${caseStudy.title}`}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 85vw, (max-width: 1024px) 50vw, 33vw"
        />
        {/* Amount Overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
          <div className="flex items-center gap-2 text-white">
            <DollarSign className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
            <span className="text-2xl font-bold">{caseStudy.amountRecovered}</span>
            <span className="text-sm text-blue-200 ml-auto">Recovered</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex-grow flex flex-col">
        {/* Title */}
        <h3 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2">
          {caseStudy.title}
        </h3>

        {/* Client Story */}
        <p className="text-sm text-gray-600 mb-4 line-clamp-3 flex-grow">
          {caseStudy.story}
        </p>

        {/* Metadata */}
        <div className="space-y-2 mb-4 text-sm">
          <div className="flex items-center gap-2 text-gray-700">
            <MapPin className="h-4 w-4 text-blue-600 flex-shrink-0" aria-hidden="true" />
            <span className="truncate">{caseStudy.county}, {caseStudy.state}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-700">
            <Clock className="h-4 w-4 text-blue-600 flex-shrink-0" aria-hidden="true" />
            <span>Recovered in {caseStudy.timeline}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-700">
            <Calendar className="h-4 w-4 text-blue-600 flex-shrink-0" aria-hidden="true" />
            <span>{caseStudy.date}</span>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {caseStudy.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Read More Link */}
        <Link
          href={`/case-studies/${caseStudy.id}`}
          className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors group"
        >
          <FileText className="h-4 w-4" aria-hidden="true" />
          <span>Read Full Case Study</span>
          <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}
