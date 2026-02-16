import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { generateMultiLocationOrganizationSchema, generateProductSchema, generateReviewSchema, DEFAULT_REVIEWS } from "@/lib/schema";
import { Header } from "@/components/sections/header";
import { Footer } from "@/components/sections/footer";
import { BackToTop } from "@/components/ui/back-to-top";
import { ChatWidget } from "@/components/ChatWidget";
import { ErrorProvider } from "@/components/error-provider";
import { OfflineBanner } from "@/components/offline-banner";
// Feature #54: Removed ThemeProvider - light theme only
import { GA_MEASUREMENT_ID } from "@/lib/ga4";
import Script from "next/script";
import { GA4Tracker } from "@/components/analytics/GA4Tracker";
import { ClarityTracker } from "@/components/analytics/ClarityTracker";
import { PerformanceTracker } from "@/components/analytics/PerformanceTracker";
import { Suspense } from "react";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: {
    template: "%s | Riverview Assets Recovery",
    default: "Recover Your Surplus Funds After Tax Auction or Foreclosure | Riverview Assets Recovery"
  },
  description: "Professional surplus funds recovery services in Florida. We help former property owners recover surplus funds from tax deed sales and foreclosures across all 67 counties.",
  keywords: ["surplus funds recovery", "florida surplus funds", "tax deed surplus", "foreclosure surplus", "overage funds", "excess proceeds"],
  authors: [{ name: "Chris Njonjo", url: "https://riverviewassetsrecoverygroup.com" }],
  creator: "Riverview Assets Recovery",
  publisher: "Riverview Assets Recovery",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
  },
  alternates: {
    canonical: "https://riverviewassetsrecoverygroup.com",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://riverviewassetsrecoverygroup.com",
    siteName: "Riverview Assets Recovery",
    title: "Recover Your Surplus Funds After Tax Auction or Foreclosure",
    description: "Professional surplus funds recovery services in Florida. We help former property owners recover surplus funds from tax deed sales and foreclosures.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Riverview Assets Recovery - Surplus Funds Recovery Services",
      },
    ],
  },
  icons: {
    icon: [
      { url: "/icon", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Recover Your Surplus Funds After Tax Auction or Foreclosure",
    description: "Professional surplus funds recovery services in Florida. We help former property owners recover surplus funds from tax deed sales and foreclosures.",
    images: ["/images/og-image.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateMultiLocationOrganizationSchema()),
          }}
        />
        {/* Product Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateProductSchema()),
          }}
        />
        {/* Review Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateReviewSchema(DEFAULT_REVIEWS)),
          }}
        />
        {/* Feature #85: Google Analytics 4 */}
        {GA_MEASUREMENT_ID && (
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            strategy="afterInteractive"
          />
        )}
        {GA_MEASUREMENT_ID && (
          <Script
            id="google-analytics"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_MEASUREMENT_ID}', {
                anonymize_ip: true,
                allow_google_signals: true,
              });
              `
            }}
          />
        )}
      </head>
      <body className={`${geistSans.variable} font-sans antialiased`}>
        {/* Feature #180: Keyboard navigation focus indicators */}
        <Script
          id="keyboard-nav-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                'use strict';

                /**
                 * Feature #180: Keyboard Navigation Focus Indicators
                 *
                 * Tracks keyboard vs mouse navigation to provide appropriate focus styling.
                 * Adds 'keyboard-nav' class to body when Tab key is pressed.
                 * Removes 'keyboard-nav' class on mouse interaction.
                 *
                 * This ensures focus indicators (outline rings) are shown only when
                 * the user is navigating with keyboard, not when clicking with mouse.
                 * Mouse users don't need focus indicators since they have hover states
                 * and direct click feedback.
                 *
                 * IMPLEMENTATION NOTES:
                 * - Uses keydown event to detect Tab key (e.key === 'Tab')
                 * - Uses mousedown event to detect mouse interaction
                 * - Class name: 'keyboard-nav' (added to <body>)
                 * - CSS can then use body.keyboard-nav selector to style focus-visible
                 *
                 * BROWSER SUPPORT:
                 * - keydown event: All modern browsers
                 * - mousedown event: All modern browsers
                 * - classList API: IE10+
                 *
                 * ACCESSIBILITY:
                 * - Respects user's preferred navigation method
                 * - Follows WCAG 2.4.7 Focus Visible guidelines
                 * - Complements existing :focus-visible pseudo-class
                 */

                /**
                 * Add 'keyboard-nav' class to body on Tab key press
                 * @param event - Keyboard event
                 */
                function handleKeyDown(event) {
                  // Check if Tab key was pressed
                  if (event.key === 'Tab') {
                    // Add keyboard-nav class if not already present
                    if (!document.body.classList.contains('keyboard-nav')) {
                      document.body.classList.add('keyboard-nav');
                      console.log("Feature #180: Keyboard navigation detected");
                    }
                  }
                }

                /**
                 * Remove 'keyboard-nav' class on mouse interaction
                 * @param event - Mouse event
                 */
                function handleMouseDown(event) {
                  // Remove keyboard-nav class if present
                  if (document.body.classList.contains('keyboard-nav')) {
                    document.body.classList.remove('keyboard-nav');
                    console.log("Feature #180: Mouse interaction detected");
                  }
                }

                // Add event listeners to document
                document.addEventListener('keydown', handleKeyDown);
                document.addEventListener('mousedown', handleMouseDown);

                // Log initialization
                console.log("Feature #180: Keyboard navigation tracking initialized");
              })();
            `
          }}
        />
        {/* Feature #177: Smooth scroll navigation for anchor links */}
        <Script
          id="smooth-scroll-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                'use strict';

                /**
                 * Feature #177: Smooth Scroll Navigation
                 *
                 * Adds JavaScript-based smooth scrolling for anchor links.
                 * This is needed because CSS scroll-behavior: smooth was disabled
                 * to improve performance and avoid animation jank.
                 *
                 * This component intercepts clicks on anchor links (href="#...") and
                 * uses scrollIntoView with smooth behavior instead of instant jumping.
                 */

                // Select all anchor tags with href starting with #
                var anchorLinks = document.querySelectorAll('a[href^="#"]');

                /**
                 * Handle smooth scroll for anchor links
                 * @param event - Click event
                 */
                function handleClick(event) {
                  var target = event.currentTarget;

                  // Check if this is an anchor link
                  var href = target.getAttribute("href");

                  if (!href || !href.startsWith("#")) {
                    return; // Not an anchor link, let default behavior happen
                  }

                  // Get the anchor value (e.g., "#main-content" -> "main-content")
                  var anchorId = href.substring(1);

                  // Skip processing for:
                  // - href="#" (empty anchor)
                  // - href="#eligibility" (opens modal/dialog, not scroll target)
                  if (anchorId === "" || anchorId === "eligibility") {
                    return;
                  }

                  // Prevent default instant jump
                  event.preventDefault();

                  // Find the target element
                  var targetElement = document.getElementById(anchorId);

                  if (!targetElement) {
                    console.warn("Smooth scroll: Target element #" + anchorId + " not found");
                    return;
                  }

                  // Use scrollIntoView with smooth behavior
                  targetElement.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                  });

                  // Update URL hash without jumping
                  if (typeof window.history.pushState === "function") {
                    window.history.pushState(null, "", href);
                  }
                }

                // Add click event listener to each anchor link
                anchorLinks.forEach(function(link) {
                  link.addEventListener("click", handleClick);
                });

                // Log that smooth scroll is initialized
                console.log("Feature #177: Smooth scroll navigation initialized");
              })();
            `
          }}
        />
        {/* Feature #54: Removed ThemeProvider - light theme only */}
        <a
          href="#main-content"
          className="skip-link"
        >
          Skip to main content
        </a>

        {/* Feature #62: Offline detection banner */}
        <OfflineBanner />

        <Header />
        <main
          id="main-content"
          role="main"
          tabIndex={-1}
          style={{
            paddingLeft: 'env(safe-area-inset-left, 0px)',
            paddingRight: 'env(safe-area-inset-right, 0px)',
          }}
        >
          <ErrorProvider>
            {children}
          </ErrorProvider>
        </main>
        <Footer />

        {/* Feature #57: Back to top floating button */}
        <ErrorProvider>
          <BackToTop />
        </ErrorProvider>

        {/* Feature #192: Chat Widget floating button */}
        <ErrorProvider>
          <ChatWidget />
        </ErrorProvider>

        {/* Feature #85: GA4 Route Change Tracking */}
        <Suspense fallback={null}>
          <GA4Tracker />
        </Suspense>

        {/* Feature #88: Microsoft Clarity Heat Mapping & Analytics */}
        <Suspense fallback={null}>
          <ClarityTracker />
        </Suspense>

        {/* Feature #94: Performance Monitoring & Core Web Vitals Tracking */}
        <Suspense fallback={null}>
          <PerformanceTracker />
        </Suspense>
      </body>
    </html>
  );
}
