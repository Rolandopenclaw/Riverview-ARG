'use client';

import { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Minimize2, Send } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface ChatResponse {
  success: boolean;
  response?: string;
  error?: string;
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [sessionId, setSessionId] = useState<string>('');
  const [mounted, setMounted] = useState(false);

  // Initialize session ID on client side only to avoid hydration mismatch
  useEffect(() => {
    const stored = localStorage.getItem('chat_session_id');
    if (stored) {
      setSessionId(stored);
    } else {
      const newId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      localStorage.setItem('chat_session_id', newId);
      setSessionId(newId);
    }
    setMounted(true);
  }, []);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen && !isMinimized) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen, isMinimized]);

  const TypingEffect = ({ text, speed = 25 }: { text: string; speed?: number }) => {
    const [displayText, setDisplayText] = useState('');
    const [index, setIndex] = useState(0);

    useEffect(() => {
      if (index < text.length) {
        const timeout = setTimeout(() => {
          setDisplayText(text.substring(0, index + 1));
          setIndex(index + 1);
        }, speed);

        return () => clearTimeout(timeout);
      }
    }, [index, text, speed]);

    return <span>{displayText}</span>;
  };

  const sendMessage = async () => {
    const trimmedInput = inputValue.trim();

    if (!trimmedInput || isSending) return;

    // Add user message
    const userMessage: Message = {
      role: 'user',
      content: trimmedInput,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsSending(true);
    setIsTyping(true);

    try {
      // Call API endpoint
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: trimmedInput,
          sessionId,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = (await response.json()) as ChatResponse;

      if (data.success && data.response) {
        // Add bot response with typing effect
        const botMessage: Message = {
          role: 'assistant',
          content: data.response,
          timestamp: new Date(),
        };

        setMessages(prev => [...prev, botMessage]);
      } else {
        throw new Error(data.error || 'Failed to get response');
      }
    } catch (error) {
      console.error('Chat error:', error);

      // Determine error type and provide helpful message
      let errorMessage = 'Sorry, I encountered an error. Please try again later.';

      if (error instanceof Error) {
        // Check for authentication errors
        if (error.message.includes('403') || error.message.includes('401')) {
          errorMessage = 'I\'m having trouble connecting right now. Please contact us directly at:\n\n📞 (813) 444-4241\n📧 contact@riverviewassetsrecoverygroup.com\n\nOr visit our contact page.';
        } else if (error.message.includes('timeout') || error.message.includes('504')) {
          errorMessage = 'I\'m taking longer than expected to respond. Please try again or contact us directly at (813) 444-4241.';
        } else if (error.message.includes('500')) {
          errorMessage = 'Something went wrong on my end. Please try again or contact us directly.';
        }
      }

      // Add error message
      const errorMsg: Message = {
        role: 'assistant',
        content: errorMessage,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsSending(false);
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 flex items-center justify-center rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 active:scale-95 group"
          style={{ backgroundColor: '#F8FF00', width: '58px', height: '58px' }}
          aria-label="Open chat"
        >
          <MessageCircle
            className="w-6 h-6 text-[#001A33] group-hover:rotate-12 transition-transform"
            strokeWidth={2.5}
          />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div
          className="fixed z-50 shadow-2xl flex flex-col transition-all duration-300"
          style={{
            bottom: isMinimized ? '80px' : '24px',
            right: '24px',
            width: isMinimized ? '300px' : '380px',
            height: isMinimized ? 'auto' : '600px',
            maxHeight: isMinimized ? 'auto' : 'calc(100vh - 100px)',
          }}
        >
          {/* Header */}
          <div
            className="p-4 flex items-center justify-between rounded-t-2xl"
            style={{ backgroundColor: '#001A33' }}
          >
            <div className="flex items-center space-x-3">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-[#001A33] font-bold text-lg"
                style={{ backgroundColor: '#F8FF00' }}
              >
                N
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm">Riverview Assistant</h3>
                <p className="text-gray-400 text-xs">Online • Usually replies instantly</p>
              </div>
            </div>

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

          {!isMinimized && (
            <>
              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-white">
                {messages.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center space-y-3">
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: '#F8FF00' }}
                    >
                      <MessageCircle className="w-8 h-8 text-[#001A33]" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Welcome to Riverview!</p>
                      <p className="text-sm text-gray-600 mt-1">
                        How can we help you recover your surplus funds today?
                      </p>
                    </div>
                  </div>
                ) : (
                  messages.map((message, index) => (
                    <div
                      key={index}
                      className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      {message.role === 'assistant' && (
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center text-[#001A33] font-bold text-sm flex-shrink-0 mr-2"
                          style={{ backgroundColor: '#F8FF00' }}
                        >
                          N
                        </div>
                      )}

                      <div
                        className={`max-w-[75%] px-4 py-2.5 rounded-2xl ${
                          message.role === 'user'
                            ? 'text-white rounded-br-sm'
                            : 'bg-gray-100 text-gray-900 rounded-bl-sm'
                        }`}
                        style={
                          message.role === 'user'
                            ? { backgroundColor: '#001A33' }
                            : undefined
                        }
                      >
                        {message.role === 'assistant' &&
                        index === messages.length - 1 &&
                        isTyping ? (
                          <TypingEffect text={message.content} />
                        ) : (
                          <p className="text-sm leading-relaxed whitespace-pre-wrap">
                            {message.content}
                          </p>
                        )}
                      </div>
                    </div>
                  ))
                )}

                {/* Loading Indicator */}
                {isSending && (
                  <div className="flex justify-start">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-[#001A33] font-bold text-sm flex-shrink-0 mr-2"
                      style={{ backgroundColor: '#F8FF00' }}
                    >
                      N
                    </div>
                    <div className="bg-gray-100 px-4 py-3 rounded-2xl rounded-bl-sm">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100" />
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200" />
                      </div>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="p-4 border-t border-gray-200 bg-white rounded-b-2xl">
                <div className="flex items-center space-x-2">
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type your message..."
                    disabled={isSending}
                    className="flex-1 px-4 py-3 rounded-full border-2 border-gray-200 focus:border-[#001A33] focus:outline-none focus:ring-2 focus:ring-[#001A33]/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  />

                  <button
                    onClick={sendMessage}
                    disabled={isSending || !inputValue.trim()}
                    className="p-3 rounded-full transition-all duration-200 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                    style={{ backgroundColor: '#001A33' }}
                    aria-label="Send message"
                  >
                    <Send className="w-5 h-5 text-white" strokeWidth={2} />
                  </button>
                </div>
                <p className="text-xs text-gray-500 mt-2 text-center">
                  Powered by AI • Responses may vary
                </p>
              </div>
            </>
          )}
        </div>
      )}

      {/* Mobile overlay */}
      {isOpen && typeof window !== 'undefined' && window.innerWidth < 640 && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
