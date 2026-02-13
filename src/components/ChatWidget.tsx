"use client";

import { MessageCircle, Send } from "lucide-react";
import { useState, useRef, useEffect, FormEvent } from "react";
import { cn } from "@/lib/utils";

/**
 * ChatWidget Component - Features #192, #194, #195, #198
 *
 * Floating chat button in bottom-right corner that opens chat window.
 *
 * Features:
 * - Fixed position at bottom-right (bottom-6 right-6)
 * - Yellow background (#F8FF00) with navy icon (#001A33)
 * - 56x56px circular button with hover scale effect
 * - Toggle functionality to open/close chat window
 * - Shadow and transition animations
 * - Expandable chat window with header (#194)
 * - Scrollable messages area with styled bubbles (#195)
 * - Chat input area with send button (#198)
 */

interface Message {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: Date;
}

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  /**
   * Auto-scroll to bottom when new messages arrive - Feature #195
   */
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  /**
   * Toggle chat window open/closed
   */
  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  /**
   * Handle form submission - Feature #198
   */
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Don't submit if empty or loading
    if (!inputValue.trim() || isLoading) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue.trim(),
      isUser: true,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    // TODO: In future feature, send to API
    // For now, just simulate bot response after 1 second
    setTimeout(() => {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: "Thank you for your message! This is a demo. The chat functionality will be connected to the N8N API in an upcoming feature.",
        isUser: false,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
      setIsLoading(false);
    }, 1000);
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

            {/* Messages Display Area - Feature #195: Scrollable messages with styled bubbles */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {messages.length === 0 ? (
                // Empty state message
                <div className="flex items-center justify-center h-full">
                  <p className="text-gray-500 text-center">
                    Hello! How can I help you with surplus funds recovery today?
                  </p>
                </div>
              ) : (
                // Message bubbles - Feature #195
                messages.map((message) => (
                  <div
                    key={message.id}
                    className={cn(
                      "flex w-full",
                      message.isUser ? "justify-end" : "justify-start"
                    )}
                  >
                    <div
                      className={cn(
                        "flex max-w-[80%]",
                        message.isUser ? "flex-row-reverse" : "flex-row",
                        "gap-2"
                      )}
                    >
                      {/* Bot avatar - Feature #195 */}
                      {!message.isUser && (
                        <div
                          className={cn(
                            "flex-shrink-0 w-8 h-8 rounded-full",
                            "bg-[#001A33]",
                            "flex items-center justify-center",
                            "text-[#F8FF00] font-semibold text-sm",
                            "shadow-sm"
                          )}
                          aria-hidden="true"
                        >
                          R
                        </div>
                      )}

                      {/* Message bubble - Feature #195 */}
                      <div
                        className={cn(
                          "px-4 py-2 shadow-sm",
                          // User message: Navy background with yellow text - Feature #195
                          message.isUser
                            ? "bg-[#001A33] text-[#F8FF00] rounded-br-sm"
                            : "bg-white text-gray-800 rounded-bl-sm",
                          // Rounded corners
                          "rounded-tl-lg rounded-tr-lg",
                          // Typography
                          "text-sm leading-relaxed"
                        )}
                      >
                        {message.content}
                      </div>
                    </div>
                  </div>
                ))
              )}
              {/* Auto-scroll anchor - Feature #195 */}
              <div ref={messagesEndRef} />
            </div>

            {/* Chat Input Area - Feature #198: Input field and send button */}
            <div className="border-t border-gray-200 p-4 shrink-0">
              <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => {
                    // Send on Enter key - Feature #198
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSubmit(e);
                    }
                  }}
                  placeholder="Type your message..."
                  disabled={isLoading}
                  className={cn(
                    "flex-1 rounded-full px-4 py-2",
                    "border border-gray-300",
                    "focus:outline-none focus:ring-2 focus:ring-[#001A33]",
                    "disabled:opacity-50 disabled:cursor-not-allowed",
                    "text-sm"
                  )}
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim() || isLoading}
                  className={cn(
                    "inline-flex items-center justify-center",
                    "rounded-full px-4 py-2",
                    "bg-[#001A33]",
                    "text-[#F8FF00]",
                    "hover:bg-[#001A33]/90",
                    "disabled:opacity-50 disabled:cursor-not-allowed",
                    "transition-all duration-200",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#001A33] focus-visible:ring-offset-2"
                  )}
                  aria-label="Send message"
                  title="Send message"
                >
                  {isLoading ? (
                    // Loading indicator
                    <svg
                      className="animate-spin h-4 w-4"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V4a8 8 0 01-16 0"
                      />
                    </svg>
                  ) : (
                    // Send icon - Feature #198
                    <Send className="h-4 w-4" aria-hidden="true" strokeWidth={2.5} />
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
