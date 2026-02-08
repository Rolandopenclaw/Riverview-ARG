'use client';

/**
 * ChatWidget Component
 *
 * Feature #7: Build Chat Widget with Typing Effect
 *
 * A floating chat widget component with:
 * - Expandable chat window (380x600px desktop, fullscreen mobile)
 * - Typing animation effect (25ms per character)
 * - Session management
 * - N8N webhook integration
 *
 * Brand Colors:
 * - Navy: #001A33
 * - Electric Yellow: #F8FF00
 */

import { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Minimize2, Send } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface ChatWidgetProps {
  webhookUrl?: string;
  isEnabled?: boolean;
}

export default function ChatWidget({
  webhookUrl = 'https://n8n.lowcodedesigners.com/webhook/e7144e3f-79ad-4b18-93d4-7d5a8d49ba28/chat',
  isEnabled = true
}: ChatWidgetProps) {
  // Chat state
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string>('');

  // Refs
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Generate session ID on mount
  useEffect(() => {
    const storedSession = localStorage.getItem('riverview-chat-session-id');
    if (storedSession) {
      setSessionId(storedSession);
    } else {
      const newSession = `session_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`;
      setSessionId(newSession);
      localStorage.setItem('riverview-chat-session-id', newSession);
    }
  }, []);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen && !isMinimized) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, [isOpen, isMinimized]);

  // Typing effect function (25ms per character)
  const typeMessage = (content: string, callback: (typedContent: string) => void) => {
    let index = 0;
    const typingSpeed = 25; // 25ms per character as specified

    const typeNextCharacter = () => {
      if (index < content.length) {
        index++;
        callback(content.substring(0, index));
        typingTimeoutRef.current = setTimeout(typeNextCharacter, typingSpeed);
      }
    };

    typeNextCharacter();
  };

  // Send message to API
  const sendMessage = async () => {
    const trimmedInput = inputValue.trim();

    if (!trimmedInput || isLoading) {
      return;
    }

    // Add user message immediately
    const userMessage: Message = {
      id: `msg_${Date.now()}_user`,
      role: 'user',
      content: trimmedInput,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: trimmedInput,
          sessionId: sessionId,
        }),
      });

      if (!response.ok) {
        throw new Error(`API returned ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();

      if (data.success && data.message) {
        // Add assistant message placeholder
        const assistantMessageId = `msg_${Date.now()}_assistant`;
        setMessages(prev => [
          ...prev,
          {
            id: assistantMessageId,
            role: 'assistant',
            content: '',
            timestamp: new Date(),
          },
        ]);

        // Apply typing effect
        let currentTypedContent = '';
        typeMessage(data.message, (typedContent) => {
          currentTypedContent = typedContent;
          setMessages(prev =>
            prev.map(msg =>
              msg.id === assistantMessageId
                ? { ...msg, content: typedContent }
                : msg
            )
          );
        });
      } else {
        throw new Error(data.error || 'No message in response');
      }
    } catch (error) {
      console.error('Chat API error:', error);

      // Add error message
      const errorMessage: Message = {
        id: `msg_${Date.now()}_error`,
        role: 'assistant',
        content: 'I apologize, but I encountered an error. Please try again.',
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Enter key press
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  // Clean up typing timeout on unmount
  useEffect(() => {
    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    };
  }, []);

  // Don't render if disabled
  if (!isEnabled) {
    return null;
  }

  return (
    <>
      {/* Floating Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-16 h-16 rounded-full shadow-2xl flex items-center justify-center z-50 transition-all duration-300 hover:scale-110 hover:shadow-[#F8FF00]/50"
          style={{
            backgroundColor: '#F8FF00', // Electric Yellow
          }}
          aria-label="Open chat"
        >
          <MessageCircle
            className="w-8 h-8"
            style={{ color: '#001A33' }} // Navy icon
          />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div
          className="fixed z-50 shadow-2xl flex flex-col transition-all duration-300"
          style={{
            bottom: isMinimized ? '24px' : '24px',
            right: '24px',
            width: isMinimized ? '380px' : '380px',
            height: isMinimized ? 'auto' : '600px',
            backgroundColor: '#ffffff',
            borderRadius: '12px',
            border: '1px solid #e5e7eb',
            overflow: 'hidden',
          }}
        >
          {/* Header - Navy Background */}
          <div
            className="flex items-center justify-between px-4 py-3"
            style={{
              backgroundColor: '#001A33', // Navy
            }}
          >
            <div className="flex items-center space-x-3">
              {/* Bot Avatar */}
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{
                  backgroundColor: '#001A33', // Navy bg
                  border: '2px solid #F8FF00', // Electric Yellow border
                }}
              >
                <span
                  className="text-lg font-bold"
                  style={{ color: '#F8FF00' }} // Electric Yellow 'R'
                >
                  R
                </span>
              </div>

              <div>
                <h3
                  className="font-semibold text-sm"
                  style={{ color: '#ffffff' }}
                >
                  Riverview Assistant
                </h3>
                <p
                  className="text-xs"
                  style={{ color: '#F8FF00' }}
                >
                  Online • Typically replies instantly
                </p>
              </div>
            </div>

            {/* Control Buttons */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setIsMinimized(!isMinimized)}
                className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                aria-label={isMinimized ? 'Expand' : 'Minimize'}
              >
                <Minimize2 className="w-4 h-4 text-white" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                aria-label="Close"
              >
                <X className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          {!isMinimized && (
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.length === 0 ? (
                // Welcome message
                <div className="text-center py-8">
                  <div
                    className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
                    style={{
                      backgroundColor: '#001A33',
                      border: '2px solid #F8FF00',
                    }}
                  >
                    <span
                      className="text-2xl font-bold"
                      style={{ color: '#F8FF00' }}
                    >
                      R
                    </span>
                  </div>
                  <h4
                    className="font-semibold mb-2"
                    style={{ color: '#001A33' }}
                  >
                    Welcome to Riverview!
                  </h4>
                  <p className="text-sm text-gray-600">
                    How can we help you recover your surplus funds today?
                  </p>
                </div>
              ) : (
                <>
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                          message.role === 'user'
                            ? 'rounded-br-sm'
                            : 'rounded-bl-sm'
                        }`}
                        style={{
                          backgroundColor:
                            message.role === 'user'
                              ? '#001A33' // Navy for user
                              : '#ffffff', // White for bot
                          color: message.role === 'user' ? '#ffffff' : '#001A33',
                          border:
                            message.role === 'assistant'
                              ? '1px solid #e5e7eb'
                              : 'none',
                        }}
                      >
                        {message.role === 'assistant' && (
                          <div className="flex items-start space-x-2">
                            {/* Bot Avatar */}
                            <div
                              className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                              style={{
                                backgroundColor: '#001A33',
                              }}
                            >
                              <span
                                className="text-xs font-bold"
                                style={{ color: '#F8FF00' }}
                              >
                                R
                              </span>
                            </div>
                            <div>
                              <p className="text-sm leading-relaxed whitespace-pre-wrap">
                                {message.content}
                                {!message.content && isLoading && message.role === 'assistant' && (
                                  <span className="inline-block animate-pulse">▊</span>
                                )}
                              </p>
                            </div>
                          </div>
                        )}

                        {message.role === 'user' && (
                          <p className="text-sm leading-relaxed whitespace-pre-wrap">
                            {message.content}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}

                  {/* Loading Indicator */}
                  {isLoading && messages.filter(m => m.role === 'assistant').length === messages.filter(m => m.role === 'user').length && (
                    <div className="flex justify-start">
                      <div
                        className="rounded-2xl rounded-bl-sm px-4 py-3 flex items-center space-x-2"
                        style={{
                          backgroundColor: '#ffffff',
                          border: '1px solid #e5e7eb',
                        }}
                      >
                        {/* Bot Avatar */}
                        <div
                          className="w-6 h-6 rounded-full flex items-center justify-center"
                          style={{
                            backgroundColor: '#001A33',
                          }}
                        >
                          <span
                            className="text-xs font-bold"
                            style={{ color: '#F8FF00' }}
                          >
                            R
                          </span>
                        </div>

                        {/* Bounce Animation Dots */}
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                        </div>
                      </div>
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </>
              )}
            </div>
          )}

          {/* Input Area */}
          {!isMinimized && (
            <div className="p-4 border-t border-gray-200">
              <div className="flex items-center space-x-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  disabled={isLoading}
                  className="flex-1 px-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#001A33] focus:border-transparent text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{
                    backgroundColor: '#ffffff',
                  }}
                />

                <button
                  onClick={sendMessage}
                  disabled={isLoading || !inputValue.trim()}
                  className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                  style={{
                    backgroundColor: '#001A33', // Navy
                  }}
                  aria-label="Send message"
                >
                  <Send className="w-5 h-5" style={{ color: '#F8FF00' }} />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Mobile Responsive Adjustments */}
      <style jsx global>{`
        @media (max-width: 640px) {
          .chat-widget-mobile {
            bottom: 0 !important;
            right: 0 !important;
            width: 100vw !important;
            height: 100vh !important;
            border-radius: 0 !important;
          }
        }
      `}</style>
    </>
  );
}
