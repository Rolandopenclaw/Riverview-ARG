import { redirect } from 'next/navigation'

// REDIRECT: Old /counties page now redirects to sitemap States section
// Provides users with comprehensive view of all available states and counties
export default function OldCountiesPage() {
  // Redirect to sitemap with States section visible
  redirect('/site-map#states')
}
