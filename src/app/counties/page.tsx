import { redirect } from 'next/navigation'

// REDIRECT: Old /counties page now uses state-based structure
// Redirect to Florida counties page as default (most counties)
export default function OldCountiesPage() {
  // Redirect to Florida counties listing
  redirect('/states/florida/counties')
}
