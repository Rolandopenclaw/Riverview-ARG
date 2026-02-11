'use client';

import { useCallback, useEffect, useRef } from 'react';

interface RiverviewChatWidgetProps {
  webhookUrl?: string;
  isEnabled?: boolean;
}

export default function RiverviewChatWidget({
  webhookUrl = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL || '',
  isEnabled = process.env.NEXT_PUBLIC_ENABLE_N8N_CHAT !== 'false'
}: RiverviewChatWidgetProps) {
  const chatInitialized = useRef(false);

  const initializeChat = useCallback(() => {
    if (!webhookUrl || chatInitialized.current || typeof window === 'undefined') {
      return;
    }

    // Create the script dynamically to load the ES module
    const script = document.createElement('script');
    script.type = 'module';

    // Properly escape the webhook URL for use in JavaScript template literal
    // We need to escape backslashes, backticks, and dollar signs
    const escapedWebhookUrl = webhookUrl
      .replace(/\\/g, '\\\\')  // Escape backslashes first
      .replace(/`/g, '\\`')    // Escape backticks
      .replace(/\$/g, '\\$');   // Escape dollar signs (template literal interpolation)

    // Get N8N credentials from environment variables
    const n8nUsername = process.env.NEXT_PUBLIC_N8N_USERNAME || 'riverview_chat_bot';
    const n8nPassword = process.env.NEXT_PUBLIC_N8N_PASSWORD || 'testingcredentialssecurity2026';
    // Use btoa() for browser-compatible base64 encoding (Buffer is Node.js only)
    const authHeader = `Basic ${btoa(`${n8nUsername}:${n8nPassword}`)}`;

    script.innerHTML = `
      import { createChat } from 'https://cdn.jsdelivr.net/npm/@n8n/chat/dist/chat.bundle.es.js';

      createChat({
        webhookUrl: \`${escapedWebhookUrl}\`,
        target: '#riverview-chat-widget',
        mode: 'window',
        loadPreviousSession: true,
        showWelcomeScreen: true,
        defaultLanguage: 'en',
        chatSessionKey: 'riverview-chat-session',
        chatInputKey: 'chatInput',

        metadata: {
          source: 'riverview-website',
          page: window.location.pathname,
          domain: 'riverviewassetsrecovery.com',
          service: 'surplus-funds-recovery'
        },

        initialMessages: [
          'Hi There ! I am Kelly. How may I help you today?'
        ],

        i18n: {
          en: {
            title: 'Have a question?',
            subtitle: '',
            footer: '',
            getStarted: 'Start Conversation',
            inputPlaceholder: 'Type a message',
          },
        },

        webhookConfig: {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': '${authHeader}',
            'X-Source': 'riverview-website'
          }
        },

        // Add avatar configuration to match GoHighLevel
        avatar: '/images/kelly-avatar.svg',
        botName: 'Kelly',

        enableStreaming: true,
      });
    `;

    try {
      document.head.appendChild(script);
      chatInitialized.current = true;
      console.log('Riverview Chat Widget script loaded successfully');
    } catch (error) {
      console.error('Failed to load Riverview Chat Widget script:', error);
    }
  }, [webhookUrl]);

  useEffect(() => {
    if (!isEnabled || !webhookUrl || typeof window === 'undefined') {
      return;
    }

    // Initialize after a short delay to ensure DOM is ready
    const timer = setTimeout(initializeChat, 500);

    return () => {
      clearTimeout(timer);
    };
  }, [webhookUrl, isEnabled, initializeChat]);

  if (!isEnabled || !webhookUrl) {
    return null;
  }

  return (
    <>
      {/* CSS styles for the chat widget */}
      <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/@n8n/chat/dist/style.css"
      />


      {/* Chat widget container */}
      <div id="riverview-chat-widget" />

      {/* Custom CSS Variables to Match GoHighLevel Design */}
      <style jsx global>{`
        :root {
          /* Exact GoHighLevel Colors */
          --chat--color-primary: #2563eb;
          --chat--color-primary-shade-50: #1d4ed8;
          --chat--color-primary-shade-100: #1e40af;
          --chat--color-secondary: #2563eb;
          --chat--color-secondary-shade-50: #1d4ed8;

          --chat--color-white: #ffffff;
          --chat--color-light: #f8fafc;
          --chat--color-light-shade-50: #f1f5f9;
          --chat--color-light-shade-100: #e2e8f0;
          --chat--color-medium: #cbd5e1;
          --chat--color-dark: #1e293b;
          --chat--color-disabled: #64748b;
          --chat--color-typing: #475569;

          /* Layout matching GoHighLevel */
          --chat--spacing: 0.875rem;
          --chat--border-radius: 0.5rem;
          --chat--transition-duration: var(--duration-fast); /* Feature #50: migrated from 0.2s */

          --chat--window--width: 360px;
          --chat--window--height: 550px;

          /* Header exactly like GoHighLevel */
          --chat--header--padding: 0.875rem 0.75rem;
          --chat--header--background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
          --chat--header--color: #ffffff;
          --chat--header--border-top: none;
          --chat--header--border-bottom: none;

          --chat--heading--font-size: 0.9375rem;
          --chat--heading--font-weight: 600;
          --chat--heading--letter-spacing: -0.01em;
          --chat--subtitle--font-size: 0.75rem;
          --chat--subtitle--line-height: 1.25;
          --chat--subtitle--font-weight: 400;

          /* Input styling to match GoHighLevel */
          --chat--textarea--height: 42px;
          --chat--textarea--border-radius: 21px;
          --chat--textarea--background: #ffffff;
          --chat--textarea--border: 1px solid #e5e7eb;
          --chat--textarea--padding: 0.6875rem 2.5rem 0.6875rem 0.875rem;
          --chat--textarea--font-size: 0.8125rem;
          --chat--textarea--line-height: 1.25;

          /* Messages exactly like GoHighLevel */
          --chat--message--font-size: 0.8125rem;
          --chat--message--padding: 0.6875rem 0.875rem;
          --chat--message--border-radius: 1rem;
          --chat--message--line-height: 1.4;
          --chat--message--margin: 0.25rem 0;
          --chat--message--font-weight: 400;

          /* Bot Messages like GoHighLevel */
          --chat--message--bot--background: #f3f4f6;
          --chat--message--bot--color: #374151;
          --chat--message--bot--border: none;
          --chat--message--bot--border-radius: 1rem 1rem 1rem 0.1875rem;

          /* User Messages like GoHighLevel */
          --chat--message--user--background: #2563eb;
          --chat--message--user--color: #ffffff;
          --chat--message--user--border: none;
          --chat--message--user--border-radius: 1rem 1rem 0.1875rem 1rem;

          --chat--message--pre--background: rgba(0, 0, 0, 0.05);

          /* Toggle Button exactly like GoHighLevel */
          --chat--toggle--background: #2563eb;
          --chat--toggle--hover--background: #1d4ed8;
          --chat--toggle--active--background: #1e40af;
          --chat--toggle--color: #ffffff;
          --chat--toggle--size: 58px;
          --chat--toggle--border-radius: 50%;
          --chat--toggle--shadow: 0 4px 12px rgba(37, 99, 235, 0.4);

          /* Messages container */
          --chat--messages--background: #ffffff;
          --chat--messages--padding: 0.75rem 0.875rem;

          /* Send button */
          --chat--send--background: #2563eb;
          --chat--send--hover--background: #1d4ed8;
          --chat--send--size: 30px;
          --chat--send--border-radius: 50%;
        }

        /* Additional Custom Styling */
        #riverview-chat-widget {
          font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif;
        }

        /* Chat toggle button hover effects */
        #riverview-chat-widget [data-key="toggle"] {
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05) !important;
          transition: all var(--duration-base) var(--ease-out) !important; /* Feature #50: migrated from 0.3s */
        }

        #riverview-chat-widget [data-key="toggle"]:hover {
          transform: scale(1.05) !important;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04) !important;
        }

        /* Chat window styling */
        #riverview-chat-widget [data-key="window"] {
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04) !important;
          border-radius: 0.5rem !important;
          overflow: hidden !important;
        }

        /* Input focus styling */
        #riverview-chat-widget textarea:focus {
          outline: none !important;
          box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.1) !important;
          border-color: #2563eb !important;
        }

        /* Mobile responsiveness */
        @media (max-width: 640px) {
          :root {
            --chat--window--width: calc(100vw - 16px);
            --chat--window--height: calc(100vh - 80px);
            --chat--toggle--size: 54px;
            --chat--header--padding: 0.75rem;
            --chat--messages--padding: 0.625rem 0.75rem;
          }
        }
      `}</style>
    </>
  );
}

export type { RiverviewChatWidgetProps };