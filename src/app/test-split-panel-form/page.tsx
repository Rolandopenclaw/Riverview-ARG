import { Metadata } from "next"
import { SplitPanelContactForm } from "@/components/forms/split-panel-contact-form"

export const metadata: Metadata = {
  title: "Test - Split Panel Contact Form",
  description: "Test page for split panel contact form component"
}

export default function TestSplitPanelFormPage() {
  return (
    <div className="min-h-screen">
      <SplitPanelContactForm />
    </div>
  )
}
