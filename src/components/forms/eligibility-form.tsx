"use client"

import { useEffect } from "react"

export function EligibilityForm() {
  useEffect(() => {
    // Load the GHL form embed script if not already loaded
    if (!document.querySelector('script[src="https://link.wizerscale.com/js/form_embed.js"]')) {
      const script = document.createElement('script')
      script.src = "https://link.wizerscale.com/js/form_embed.js"
      script.async = true
      document.head.appendChild(script)
    }
  }, [])

  return (
    <div className="w-full">
      <iframe
        src="https://link.wizerscale.com/widget/form/psrd72vJXgLD3ncoFksW"
        style={{
          width: "100%",
          height: "1177px",
          border: "none",
          borderRadius: "8px"
        }}
        id="inline-psrd72vJXgLD3ncoFksW"
        data-layout='{"id":"INLINE"}'
        data-trigger-type="alwaysShow"
        data-trigger-value=""
        data-activation-type="alwaysActivated"
        data-activation-value=""
        data-deactivation-type="neverDeactivate"
        data-deactivation-value=""
        data-form-name="eligibility"
        data-height="1177"
        data-layout-iframe-id="inline-psrd72vJXgLD3ncoFksW"
        data-form-id="psrd72vJXgLD3ncoFksW"
        title="Eligibility Checker - Riverview Assets Recovery"
        loading="lazy"
      />
    </div>
  )
}