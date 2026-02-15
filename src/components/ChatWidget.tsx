"use client";

import { MessageCircle, Send } from "lucide-react";
import { useState, useRef, useEffect, FormEvent, KeyboardEvent } from "react";
import { cn } from "@/lib/utils";

/**
 * ChatWidget Component - Features #192, #194, #195, #196, #197, #198, #190, #191, #203, #199, #200, #201, #204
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
 * - N8N webhook integration with authentication (#190)
 * - Error handling for API failures (#191)
 * - Typing effect animation for bot responses (#196)
 * - Loading indicator with bounce animation (#197)
 * - Chat input area with send button (#198)
 * - Full keyboard navigation with focus management (#203)
 * - Send messages to webhook and display responses (#199)
 * - sessionStorage conversation persistence (#200)
 * - Company-branded initial greeting message (#201)
 * - ARIA accessibility attributes for screen readers (#204)
 */

interface Message {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: Date;
  isTyping?: boolean; // Feature #196: Track typing animation state
}

// Feature #200: Storage keys for sessionStorage
const CHAT_STORAGE_KEY = 'riverview_chat_messages';
const SESSION_STORAGE_KEY = 'riverview_chat_session';
const GREETING_SHOWN_KEY = 'riverview_chat_greeting_shown';

export function ChatWidget() {
  // Feature #200: Load messages and session ID from sessionStorage on mount
  const [isOpen, setIsOpen] = useState(false);
  const [hasShownGreeting, setHasShownGreeting] = useState(() => {
    // Check sessionStorage to see if greeting was already shown in this session
    if (typeof window !== "undefined") {
      try {
        return sessionStorage.getItem(GREETING_SHOWN_KEY) === 'true';
      } catch (error) {
        console.error('Error checking greeting status:', error);
        return false;
      }
    }
    return false;
  });
  const [messages, setMessages] = useState<Message[]>(() => {
    if (typeof window !== "undefined") {
      try {
        const stored = sessionStorage.getItem(CHAT_STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          // Convert timestamp strings back to Date objects
          return parsed.map((msg: any) => ({
            ...msg,
            timestamp: new Date(msg.timestamp)
          }));
        }
      } catch (error) {
        console.error('Error loading chat from sessionStorage:', error);
      }
    }
    return [];
  });

  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Feature #200: Load or create session ID
  const [sessionId] = useState(() => {
    if (typeof window !== "undefined") {
      try {
        const storedSession = sessionStorage.getItem(SESSION_STORAGE_KEY);
        if (storedSession) {
          return storedSession;
        }
      } catch (error) {
        console.error('Error loading session ID from sessionStorage:', error);
      }
    }
    // Create new session ID
    const newSessionId = crypto.randomUUID();
    // Save to sessionStorage
    if (typeof window !== "undefined") {
      try {
        sessionStorage.setItem(SESSION_STORAGE_KEY, newSessionId);
      } catch (error) {
        console.error('Error saving session ID to sessionStorage:', error);
      }
    }
    return newSessionId;
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Feature #203: Keyboard navigation refs
  const chatWindowRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const minimizeButtonRef = useRef<HTMLButtonElement>(null);
  const chatButtonRef = useRef<HTMLButtonElement>(null);
  const lastFocusedElementRef = useRef<HTMLElement | null>(null);

  /**
   * Auto-scroll to bottom when new messages arrive - Feature #195
   */
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]); // Include isLoading to scroll when loading indicator appears

  /**
   * Feature #201: Show branded greeting message on first open
   * Only shows if no messages exist in sessionStorage (first-time visitor)
   * Greeting: "Hi! Welcome to Riverview Assets Recovery. How can I assist you with surplus funds recovery?"
   */
  useEffect(() => {
    // Only show greeting when chat opens and hasn't been shown yet
    if (isOpen && !hasShownGreeting) {
      // Check if this is truly first time (no messages in storage)
      if (messages.length === 0) {
        const greetingMessage: Message = {
          id: 'greeting-' + Date.now(),
          content: 'Hi! Welcome to Riverview Assets Recovery. How can I assist you with surplus funds recovery?',
          isUser: false,
          timestamp: new Date()
        };
        setMessages([greetingMessage]);
        // Mark greeting as shown in sessionStorage so it persists across close/reopen
        if (typeof window !== "undefined") {
          try {
            sessionStorage.setItem(GREETING_SHOWN_KEY, 'true');
          } catch (error) {
            console.error('Error saving greeting status:', error);
          }
        }
        setHasShownGreeting(true);
      } else {
        // Already have messages from sessionStorage, mark greeting as shown
        if (typeof window !== "undefined") {
          try {
            sessionStorage.setItem(GREETING_SHOWN_KEY, 'true');
          } catch (error) {
            console.error('Error saving greeting status:', error);
          }
        }
        setHasShownGreeting(true);
      }
    }
    // Only re-run when isOpen changes or hasShownGreeting changes
    // DO NOT include messages.length - it causes infinite loop when clearing messages
  }, [isOpen, hasShownGreeting]);

  /**
   * Feature #200: Save messages to sessionStorage on every update
   */
  useEffect(() => {
    if (typeof window !== "undefined" && messages.length > 0) {
      try {
        sessionStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(messages));
      } catch (error) {
        console.error('Error saving chat to sessionStorage:', error);
      }
    }
  }, [messages]);

  /**
   * Feature #200: Clear sessionStorage when user explicitly closes chat (X button)
   */
  const closeChatAndClear = () => {
    if (typeof window !== "undefined") {
      try {
        sessionStorage.removeItem(CHAT_STORAGE_KEY);
        sessionStorage.removeItem(SESSION_STORAGE_KEY);
        sessionStorage.removeItem(GREETING_SHOWN_KEY); // Clear greeting shown flag
      } catch (error) {
        console.error('Error clearing chat from sessionStorage:', error);
      }
    }
    // Clear the messages state only
    // Note: We do NOT reset hasShownGreeting state - it persists for this page session
    // This prevents the greeting from showing again on next open (which is correct UX)
    setMessages([]);
    setIsOpen(false);
  };

  /**
   * Feature #203: Focus management when chat opens/closes
   * - Save last focused element when opening chat
   * - Move focus to input when chat opens
   * - Restore focus to chat button when chat closes
   */
  useEffect(() => {
    if (isOpen) {
      // Save the currently focused element
      lastFocusedElementRef.current = document.activeElement as HTMLElement;
      // Focus input field after chat opens
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    } else {
      // Restore focus to chat button when closed
      if (lastFocusedElementRef.current) {
        setTimeout(() => {
          lastFocusedElementRef.current?.focus();
        }, 100);
      }
    }
  }, [isOpen]);

  /**
   * Feature #203: Focus trap within chat window
   * - Tab key cycles through focusable elements
   * - Shift+Tab cycles backwards
   * - Prevents tabbing outside modal
   */
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;

      const chatWindow = chatWindowRef.current;
      if (!chatWindow) return;

      const focusableElements = chatWindow.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      const firstFocusable = focusableElements[0] as HTMLElement;
      const lastFocusable = focusableElements[focusableElements.length - 1] as HTMLElement;

      if (e.shiftKey) {
        // Shift+Tab: if at first element, wrap to last
        if (document.activeElement === firstFocusable) {
          e.preventDefault();
          lastFocusable.focus();
        }
      } else {
        // Tab: if at last element, wrap to first
        if (document.activeElement === lastFocusable) {
          e.preventDefault();
          firstFocusable.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  /**
   * Feature #203: Escape key closes chat
   */
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen]);

  /**
   * Toggle chat window open/closed
   */
  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  /**
   * Handle form submission - Feature #198, #190, #196
   *
   * Sends user message to N8N webhook API with typing effect animation.
   */
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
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
    const messageToSend = inputValue.trim();
    setInputValue("");
    setIsLoading(true);

    try {
      // Feature #190: Send to N8N webhook API
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: messageToSend,
          sessionId
        })
      });

      const data = await response.json();

      if (!response.ok) {
        // Handle API errors
        const errorMessage: Message = {
          id: (Date.now() + 1).toString(),
          content: data.error || "Sorry, I'm having trouble connecting right now. Please try again.",
          isUser: false,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, errorMessage]);
        setIsLoading(false);
        return;
      }

      // Extract bot response from N8N data
      const botResponseText = data.output || data.message || data.responseText || "I received your message but couldn't generate a response.";

      // Feature #196: Create bot message with typing animation
      const botMessageId = (Date.now() + 1).toString();
      const botMessage: Message = {
        id: botMessageId,
        content: "", // Start empty for typing effect
        isUser: false,
        timestamp: new Date(),
        isTyping: true // Mark as typing
      };
      setMessages(prev => [...prev, botMessage]);

      // Feature #196: Typing effect - 25ms per character
      const characters = botResponseText.split('');
      let currentContent = '';

      for (let i = 0; i < characters.length; i++) {
        currentContent += characters[i];
        setMessages(prev => prev.map(msg =>
          msg.id === botMessageId
            ? { ...msg, content: currentContent }
            : msg
        ));
        // 25ms delay per character
        await new Promise(resolve => setTimeout(resolve, 25));
      }

      // Mark typing as complete
      setMessages(prev => prev.map(msg =>
        msg.id === botMessageId
          ? { ...msg, isTyping: false }
          : msg
      ));

      setIsLoading(false);

    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: "Sorry, I can't reach the chat service right now. Please try again.",
        isUser: false,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Chat Button - Feature #203: Has ref for focus restoration */}
      <button
        ref={chatButtonRef}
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
          // Focus styles for accessibility - Feature #203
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
      {/* Feature #203: Added ref for focus trap */}
      {/* Feature #204: Added comprehensive ARIA attributes */}
      {isOpen && (
        <div
          ref={chatWindowRef}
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
          aria-labelledby="chat-heading"
          aria-label="Chat window for Riverview Assets Recovery support"
        >
          <div className="flex flex-col h-full">
            {/* Header - Feature #194 requirements: Navy background, "Have a question?" title, minimize/close buttons */}
            {/* Feature #204: Added id for aria-labelledby on chat window */}
            <div className="relative bg-[#001A33] text-white p-4 rounded-t-lg shrink-0">
              <h2 id="chat-heading" className="text-lg font-semibold pr-16">Have a question?</h2>

              {/* Minimize button - Feature #194 */}
              {/* Feature #203: Added ref for keyboard navigation */}
              {/* Feature #204: Enhanced ARIA label for clarity */}
              <button
                ref={minimizeButtonRef}
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-10 text-white hover:text-gray-200 transition-colors p-1"
                aria-label="Minimize chat window"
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
              {/* Feature #200: Clears sessionStorage when X button is clicked */}
              {/* Feature #203: Added ref for keyboard navigation */}
              {/* Feature #204: Enhanced ARIA label for clarity */}
              <button
                ref={closeButtonRef}
                onClick={closeChatAndClear}
                className="absolute top-4 right-4 text-white hover:text-gray-200 transition-colors p-1"
                aria-label="Close chat and clear conversation"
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
            {/* Feature #204: Added aria-live for screen reader announcements of new messages */}
            <div
              className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50"
              role="log"
              aria-live="polite"
              aria-atomic="false"
              aria-label="Chat messages"
            >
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
                        {/* Feature #196: Show typing cursor while animating */}
                        {message.isTyping && (
                          <span className="inline-block w-2 h-4 ml-1 bg-[#001A33] animate-pulse" />
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}

              {/* Feature #197: Loading indicator with bounce animation */}
              {isLoading && (
                <div className="flex w-full justify-start">
                  <div className="flex gap-2 max-w-[80%]">
                    {/* Bot avatar */}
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

                    {/* Loading indicator with 3 bouncing dots */}
                    <div className="bg-white px-4 py-2 rounded-tl-lg rounded-tr-lg rounded-bl-sm shadow-sm">
                      <div className="flex gap-1 items-center">
                        {/* Dot 1 - 0ms delay */}
                        <div
                          className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                          style={{ animationDelay: '0ms' }}
                        />
                        {/* Dot 2 - 150ms delay */}
                        <div
                          className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                          style={{ animationDelay: '150ms' }}
                        />
                        {/* Dot 3 - 300ms delay */}
                        <div
                          className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                          style={{ animationDelay: '300ms' }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Auto-scroll anchor - Feature #195 */}
              <div ref={messagesEndRef} />
            </div>

            {/* Chat Input Area - Feature #198: Input field and send button */}
            {/* Feature #203: Input ref for auto-focus when chat opens */}
            {/* Feature #204: Added ARIA labels for input and send button */}
            <div className="border-t border-gray-200 p-4 shrink-0">
              <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  id="chat-input"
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
                  disabled={isLoading || messages.some(m => m.isTyping)} // Feature #196: Disable during typing
                  aria-label="Type your message to Riverview Assets Recovery"
                  aria-describedby="chat-instructions"
                  className={cn(
                    "flex-1 rounded-full px-4 py-2",
                    "border border-gray-300",
                    "focus:outline-none focus:ring-2 focus:ring-[#001A33]",
                    "disabled:opacity-50 disabled:cursor-not-allowed",
                    "text-sm"
                  )}
                />
                <span id="chat-instructions" className="sr-only">
                  Press Enter to send your message. Use Shift+Enter for a new line.
                </span>
                <button
                  type="submit"
                  disabled={!inputValue.trim() || isLoading || messages.some(m => m.isTyping)} // Feature #196: Disable during typing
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
                  aria-label="Send message to Riverview Assets Recovery"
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
