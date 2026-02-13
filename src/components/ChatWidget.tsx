"use client";

import { MessageCircle } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

/**
 * ChatWidget Component - Feature #192
 *
 * Floating chat button in bottom-right corner that opens the chat window.
 *
 * Features:
 * - Fixed position at bottom-right (bottom-6 right-6)
 * - Yellow background (#F8FF00) with navy icon (#001A33)
 * - 56x56px circular button with hover scale effect
 * - Toggle functionality to open/close chat window
 * - Shadow and transition animations
 */
export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);

  /**
   * Toggle chat window open/closed
   */
  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      {/* Floating Chat Button */}
      <button
        onClick={toggleChat}
        className={cn(
          // Fixed positioning at bottom right
          "fixed bottom-6 right-6 z-50",
          // Safe area insets for notched devices
          "pb-[env(safe-area-inset-bottom,24px)]",
          "pr-[env(safe-area-inset-right,24px)]",
          // Button styling - Feature #192 requirements
          "inline-flex items-center justify-center",
          "w-14 h-14", // 56x56px
          "rounded-full",
          "bg-[#F8FF00]", // Yellow background
          "text-[#001A33]", // Navy icon color
          "shadow-lg",
          // Hover effects - Feature #192 requirements
          "hover:shadow-xl",
          "hover:scale-105",
          "transition-all duration-200",
          // Focus styles for accessibility
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        )}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close chat" : "Open chat"}
        title="Chat with us"
      >
        <MessageCircle
          className="h-6 w-6"
          aria-hidden="true"
          strokeWidth={2.5}
        />
      </button>

      {/* Chat Window - Feature #194: Expandable chat window with header */}
      {isOpen && (
        <div
          className={cn(
            // Fixed positioning next to button
            "fixed bottom-24 right-6 z-50",
            // Safe area insets
            "pb-[env(safe-area-inset-bottom,24px)]",
            "pr-[env(safe-area-inset-right,24px)]",
            // Window styling - Feature #194 requirements
            "bg-white rounded-lg shadow-2xl",
            // Responsive sizing - Feature #194 requirements
            // Desktop: 380x600px
            "w-[380px] h-[600px]",
            // Mobile: fullscreen
            "fixed inset-0 md:inset-auto md:bottom-24 md:right-6",
            "w-full h-full md:w-[380px] md:h-[600px]",
            "rounded-none md:rounded-lg"
          )}
          role="dialog"
          aria-modal="true"
          aria-label="Chat window"
        >
          <div className="flex flex-col h-full">
            {/* Header - Feature #194 requirements: Navy background, "Have a question?" title, minimize/close buttons */}
            <div className="relative bg-[#001A33] text-white p-4 rounded-t-lg shrink-0">
              <h2 className="text-lg font-semibold pr-16">Have a question?</h2>

              {/* Minimize button - Feature #194 */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-10 text-white hover:text-gray-200 transition-colors p-1"
                aria-label="Minimize chat"
                title="Minimize chat"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-5"
                  aria-hidden="true"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </button>

              {/* Close button - Feature #194: Clears session */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 text-white hover:text-gray-200 transition-colors p-1"
                aria-label="Close chat"
                title="Close chat"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-5"
                  aria-hidden="true"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* Content area - Feature #194 placeholder */}
            <div className="flex-1 p-4 flex items-center justify-center overflow-auto">
              <p className="text-gray-500 text-center">
                Chat messages will be implemented in future features
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
