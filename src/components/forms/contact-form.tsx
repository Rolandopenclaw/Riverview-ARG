"use client"

import { useEffect } from "react"

export function ContactForm() {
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
        src="https://link.wizerscale.com/widget/form/6jn67cdnmQABCATdeShN"
        style={{
          width: "100%",
          height: "1654px",
          border: "none",
          borderRadius: "8px"
        }}
        id="inline-6jn67cdnmQABCATdeShN"
        data-layout='{"id":"INLINE"}'
        data-trigger-type="alwaysShow"
        data-trigger-value=""
        data-activation-type="alwaysActivated"
        data-activation-value=""
        data-deactivation-type="neverDeactivate"
        data-deactivation-value=""
        data-form-name="contact"
        data-height="1654"
        data-layout-iframe-id="inline-6jn67cdnmQABCATdeShN"
        data-form-id="6jn67cdnmQABCATdeShN"
        title="Contact Form - Riverview Assets Recovery"
        loading="lazy"
      />
    </div>
  )
}