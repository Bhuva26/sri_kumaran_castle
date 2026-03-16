"use client"

import { useState, useRef, useEffect } from "react"
import { MessageCircle, Send, X, Minimize2, Maximize2 } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"

interface Message {
  id: string
  text: string
  sender: "user" | "bot"
  timestamp: Date
  type: "text" | "suggestion" | "action"
}

interface QuickAction {
  id: string
  label: string
  description: string
  icon: string
  action: () => void
}

export function AIChatbot() {
  const { user } = useAuth()
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hello! I'm your AI assistant for Sri Kumaran Castle Inn. How can I help you today?",
      sender: "bot",
      timestamp: new Date(),
      type: "text"
    }
  ])
  const [inputMessage, setInputMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const quickActions: QuickAction[] = [
    {
      id: "1",
      label: "Book Room",
      description: "Find and book available rooms",
      icon: "🏠",
      action: () => window.location.href = "/rooms"
    },
    {
      id: "2",
      label: "Check Booking",
      description: "View your booking details",
      icon: "📅",
      action: () => window.location.href = "/dashboard"
    },
    {
      id: "3",
      label: "Room Service",
      description: "Request housekeeping or maintenance",
      icon: "🔧",
      action: () => window.location.href = "/contact"
    },
    {
      id: "4",
      label: "Hotel Info",
      description: "Amenities and facilities",
      icon: "ℹ️",
      action: () => window.location.href = "/#amenities"
    }
  ]

  const suggestions = [
    "What are the check-in and check-out times?",
    "Do you have airport pickup service?",
    "What amenities are included in the rooms?",
    "Is breakfast included in the booking?",
    "Can I modify my booking?",
    "What's your cancellation policy?",
    "Do you have special packages for families?",
    "Are there any discounts for longer stays?",
    "What payment methods do you accept?",
    "Is parking available at the hotel?",
    "Do you have conference facilities?"
  ]

  const generateBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase()
    
    // Booking related queries
    if (lowerMessage.includes("book") || lowerMessage.includes("room") || lowerMessage.includes("available")) {
      return "I can help you find the perfect room! We have Standard, Deluxe, and Family Suites available. Would you like to see our room options or check availability for specific dates?"
    }
    
    // Check-in/out queries
    if (lowerMessage.includes("check") || lowerMessage.includes("time")) {
      return "Our check-in time is 2:00 PM and check-out is 11:00 AM. Early check-in may be available based on room availability. Would you like to know about our express check-out service?"
    }
    
    // Service queries
    if (lowerMessage.includes("service") || lowerMessage.includes("amenities")) {
      return "All our rooms include AC, Wi-Fi, TV, and daily housekeeping. Deluxe rooms and suites also include mini-bar and premium amenities. Is there a specific service you're interested in?"
    }
    
    // Price queries
    if (lowerMessage.includes("price") || lowerMessage.includes("cost") || lowerMessage.includes("rate")) {
      return "Our room rates start from ₹1,500 for Standard Rooms, ₹2,500 for Deluxe Rooms, and ₹5,000 for Family Suites. Prices vary by season and availability. Would you like me to check current rates for your dates?"
    }
    
    // Cancellation queries
    if (lowerMessage.includes("cancel") || lowerMessage.includes("policy")) {
      return "Our cancellation policy allows free cancellation up to 24 hours before check-in. After that, the first night is charged. Cancellations can be made through your booking confirmation or by contacting our front desk."
    }
    
    // General greeting
    if (lowerMessage.includes("hello") || lowerMessage.includes("hi") || lowerMessage.includes("help")) {
      return "Welcome to Sri Kumaran Castle Inn! I'm here to help you with bookings, room information, hotel services, or any other questions you might have. What would you like to know?"
    }
    
    return "I understand you're asking about " + userMessage + ". Let me connect you with our human staff for more detailed assistance, or you can explore our booking system and amenities section. Is there anything specific I can help you with?"
  }

  const sendMessage = () => {
    if (!inputMessage.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      sender: "user",
      timestamp: new Date(),
      type: "text"
    }

    setMessages(prev => [...prev, userMessage])
    setInputMessage("")
    setIsTyping(true)

    // Simulate bot response
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: generateBotResponse(inputMessage),
        sender: "bot",
        timestamp: new Date(),
        type: "text"
      }
      setMessages(prev => [...prev, botResponse])
      setIsTyping(false)
    }, 1500)
  }

  const handleQuickAction = (action: QuickAction) => {
    const actionMessage: Message = {
      id: Date.now().toString(),
      text: `I'll help you with ${action.label.toLowerCase()}.`,
      sender: "bot",
      timestamp: new Date(),
      type: "action"
    }
    setMessages(prev => [...prev, actionMessage])
    action.action()
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  if (!user) {
    return null
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {/* Chat Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-hotel-gold text-white p-3 rounded-full shadow-lg hover:bg-hotel-gold/90 transition-all"
        >
          <MessageCircle className="h-5 w-5" />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="mb-4 w-80 h-96 bg-white rounded-lg shadow-2xl border border-gray-200 flex flex-col">
          {/* Header */}
          <div className="flex justify-between items-center p-4 border-b bg-gray-50">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm font-medium">AI Assistant</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              <Minimize2 className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-xs ${
                  message.sender === 'user' 
                    ? 'bg-hotel-gold text-white' 
                    : 'bg-gray-100 text-gray-800'
                } rounded-lg p-3`}
              >
                  {message.type === 'action' && (
                    <div className="text-xs text-gray-500 mb-1">Action</div>
                  )}
                  <p className="text-sm">{message.text}</p>
                  <div className="text-xs text-gray-500 mt-1">
                    {message.timestamp.toLocaleTimeString()}
                  </div>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-100 text-gray-800 rounded-lg p-3">
                  <div className="flex items-center gap-2">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                    </div>
                    <span className="text-sm">AI is typing...</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="p-4 border-t bg-gray-50">
            <div className="text-sm font-medium mb-2">Quick Actions:</div>
            <div className="grid grid-cols-2 gap-2">
              {quickActions.map((action) => (
                <button
                  key={action.id}
                  onClick={() => handleQuickAction(action)}
                  className="flex items-center gap-2 p-2 text-left hover:bg-gray-100 rounded transition-colors"
                >
                  <span className="text-lg">{action.icon}</span>
                  <div>
                    <div className="text-sm font-medium">{action.label}</div>
                    <div className="text-xs text-gray-500">{action.description}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Input Area */}
          <div className="p-4 border-t">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Ask me anything..."
                className="flex-1 border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-hotel-gold"
              />
              <button
                onClick={sendMessage}
                disabled={!inputMessage.trim()}
                className="bg-hotel-gold text-white p-2 rounded-md hover:bg-hotel-gold/90 disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
