"use client"

import { Quote, Star } from "lucide-react"
import Image from "next/image"

export interface Testimonial {
  id: string
  name: string
  location: string
  quote: string
  amount: string
  avatar: string
  rating: number
}

const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Margaret Johnson",
    location: "Miami, FL",
    quote: "I had no idea I was entitled to funds from my mother's property. Riverview found $12,500 I didn't know existed. The entire process was smooth and professional.",
    amount: "$12,500",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
    rating: 5
  },
  {
    id: "2",
    name: "Robert Chen",
    location: "Tampa, FL",
    quote: "After my foreclosure, I thought everything was lost. They helped me recover over $8,000 in surplus funds. I'm so grateful for their persistence and expertise.",
    amount: "$8,200",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    rating: 5
  },
  {
    id: "3",
    name: "Sarah Williams",
    location: "Orlando, FL",
    quote: "The team was incredibly helpful and transparent throughout the entire process. They recovered $15,750 from my tax deed sale. Highly recommend their services!",
    amount: "$15,750",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    rating: 5
  },
  {
    id: "4",
    name: "Michael Torres",
    location: "Jacksonville, FL",
    quote: "I was skeptical at first, but they proved me wrong. Found $6,800 that I was entitled to. Professional, courteous, and efficient. Thank you!",
    amount: "$6,800",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    rating: 5
  },
  {
    id: "5",
    name: "Linda Martinez",
    location: "Fort Lauderdale, FL",
    quote: "After my husband passed away, dealing with finances was overwhelming. Riverview recovered $22,000 from his property sale. A true blessing during a difficult time.",
    amount: "$22,000",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
    rating: 5
  },
  {
    id: "6",
    name: "David Thompson",
    location: "St. Petersburg, FL",
    quote: "I received a letter and almost threw it away. So glad I called! They recovered $9,400 within 90 days. Excellent communication and results.",
    amount: "$9,400",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    rating: 5
  }
]

interface TestimonialsProps {
  className?: string
}

export function Testimonials({ className = "" }: TestimonialsProps) {
  return (
    <section
      className={`py-16 sm:py-24 bg-white ${className}`}
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center mb-12">
          <h2
            id="testimonials-heading"
            className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl"
          >
            What Our Clients Say
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Real stories from real people who recovered their surplus funds with our help.
          </p>
        </div>

        {/* Mobile: Horizontal scrollable testimonials */}
        <div className="sm:hidden">
          <div
            className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
            role="list"
            aria-label="Client testimonials"
          >
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="flex-none w-[85vw] max-w-[340px] snap-center"
                role="listitem"
              >
                <TestimonialCard testimonial={testimonial} />
              </div>
            ))}
          </div>
        </div>

        {/* Desktop: Grid layout */}
        <div
          className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          role="list"
          aria-label="Client testimonials"
        >
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              role="listitem"
            >
              <TestimonialCard testimonial={testimonial} />
            </div>
          ))}
        </div>

        {/* Trust Badge */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 rounded-full px-6 py-3">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="h-5 w-5 fill-yellow-400 text-yellow-400"
                  aria-hidden="true"
                />
              ))}
            </div>
            <span className="text-sm font-semibold text-gray-900">
              Trusted by 2,500+ clients nationwide
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

interface TestimonialCardProps {
  testimonial: Testimonial
}

function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <article className="group relative bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-6 border border-gray-200 h-full flex flex-col shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-150 ease-out">
      {/* Quote Icon */}
      <Quote className="absolute top-4 right-4 h-8 w-8 text-blue-200 opacity-50" aria-hidden="true" />

      {/* Rating */}
      <div className="flex gap-1 mb-4" aria-label={`${testimonial.rating} out of 5 stars`}>
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star
            key={i}
            className="h-4 w-4 fill-yellow-400 text-yellow-400"
            aria-hidden="true"
          />
        ))}
      </div>

      {/* Quote */}
      <blockquote className="flex-grow mb-4">
        <p className="text-gray-700 leading-relaxed">
          "{testimonial.quote}"
        </p>
      </blockquote>

      {/* Amount Recovered Badge */}
      <div className="mb-4">
        <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 font-semibold rounded-lg px-3 py-1.5 text-sm">
          <span>Recovered</span>
          <span className="text-lg">{testimonial.amount}</span>
        </div>
      </div>

      {/* Author Info */}
      <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
        <div className="relative flex-none">
          <div className="h-12 w-12 rounded-full overflow-hidden bg-gray-200 ring-2 ring-white">
            <Image
              src={testimonial.avatar}
              alt={`Photo of ${testimonial.name}`}
              width={48}
              height={48}
              className="object-cover"
            />
          </div>
        </div>
        <div className="flex-grow min-w-0">
          <p className="font-semibold text-gray-900 truncate">
            {testimonial.name}
          </p>
          <p className="text-sm text-gray-600 truncate flex items-center gap-1">
            <svg
              className="h-3 w-3 flex-shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            {testimonial.location}
          </p>
        </div>
      </div>
    </article>
  )
}
