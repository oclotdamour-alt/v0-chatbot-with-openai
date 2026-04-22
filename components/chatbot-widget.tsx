"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MessageCircle, X, Send, Clock, Sparkles, ChevronUp } from "lucide-react"

interface Message {
  id: number
  type: "user" | "bot"
  content: string
  timestamp: Date
}

const initialMessages: Message[] = [
  {
    id: 1,
    type: "bot",
    content: "Welcome to Chronos Luxe. I'm Aeon, your personal temporal concierge. How may I assist you with planning your journey through time?",
    timestamp: new Date(),
  },
]

const suggestedQuestions = [
  "What eras can I visit?",
  "How does time travel work?",
  "What's included in a trip?",
]

export function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = (content: string) => {
    if (!content.trim()) return

    const userMessage: Message = {
      id: messages.length + 1,
      type: "user",
      content: content.trim(),
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsTyping(true)

    // Simulate bot response
    setTimeout(() => {
      const botResponses: Record<string, string> = {
        "What eras can I visit?":
          "We offer journeys to over 50 carefully curated eras, from Ancient Egypt (3000 BCE) to the Space Age (1969 CE). Our most popular destinations include Renaissance Florence, Victorian London, and the Roaring Twenties in New York.",
        "How does time travel work?":
          "Our proprietary Temporal Displacement Technology creates a stable chronological corridor to your chosen era. You'll travel in absolute comfort aboard our Luxe Time Vessels, with personal temporal guides ensuring your safety throughout.",
        "What's included in a trip?":
          "Each journey includes: premium temporal transportation, era-appropriate attire by renowned designers, private accommodations, personal historians, gourmet dining experiences authentic to the period, and 24/7 concierge support across all timelines.",
      }

      const botMessage: Message = {
        id: messages.length + 2,
        type: "bot",
        content:
          botResponses[content] ||
          "Thank you for your inquiry. For detailed information about our exclusive temporal journeys, I recommend speaking with one of our dedicated temporal advisors. Shall I schedule a private consultation for you?",
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, botMessage])
      setIsTyping(false)
    }, 1500)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    handleSendMessage(inputValue)
  }

  return (
    <>
      {/* Chat Widget Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-primary/25 ${
          isOpen ? "scale-0 opacity-0" : "scale-100 opacity-100"
        }`}
        aria-label="Open chat"
      >
        <MessageCircle className="h-6 w-6" />
        {/* Pulse Animation */}
        <span className="absolute h-full w-full animate-ping rounded-full bg-primary opacity-20" />
      </button>

      {/* Chat Window */}
      <Card
        className={`fixed bottom-6 right-6 z-50 w-[380px] max-w-[calc(100vw-3rem)] overflow-hidden border-border/50 bg-card/95 shadow-2xl backdrop-blur-xl transition-all duration-300 ${
          isOpen
            ? "scale-100 opacity-100"
            : "pointer-events-none scale-95 opacity-0"
        }`}
      >
        {/* Header */}
        <CardHeader className="border-b border-border/50 bg-gradient-to-r from-secondary to-card p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-primary/20">
                <Sparkles className="h-5 w-5 text-primary" />
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-card bg-green-500" />
              </div>
              <div>
                <CardTitle className="text-sm font-medium text-card-foreground">
                  Aeon
                </CardTitle>
                <p className="text-xs text-muted-foreground">
                  Temporal Concierge
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
              className="h-8 w-8 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>

        {/* Messages */}
        <CardContent className="h-80 overflow-y-auto p-4">
          <div className="flex flex-col gap-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.type === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 ${
                    message.type === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground"
                  }`}
                >
                  <p className="text-sm leading-relaxed">{message.content}</p>
                  <p
                    className={`mt-1 text-[10px] ${
                      message.type === "user"
                        ? "text-primary-foreground/60"
                        : "text-muted-foreground"
                    }`}
                  >
                    {message.timestamp.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="flex items-center gap-1 rounded-2xl bg-secondary px-4 py-3">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground" />
                  <span
                    className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground"
                    style={{ animationDelay: "0.1s" }}
                  />
                  <span
                    className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground"
                    style={{ animationDelay: "0.2s" }}
                  />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </CardContent>

        {/* Suggested Questions */}
        {messages.length <= 2 && !isTyping && (
          <div className="border-t border-border/50 p-3">
            <p className="mb-2 text-xs text-muted-foreground">
              Quick questions:
            </p>
            <div className="flex flex-wrap gap-2">
              {suggestedQuestions.map((question) => (
                <button
                  key={question}
                  onClick={() => handleSendMessage(question)}
                  className="rounded-full border border-border/50 bg-secondary/50 px-3 py-1.5 text-xs text-secondary-foreground transition-colors hover:bg-primary hover:text-primary-foreground hover:border-primary"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <form
          onSubmit={handleSubmit}
          className="border-t border-border/50 p-3"
        >
          <div className="flex gap-2">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask about your temporal journey..."
              className="flex-1 border-border/50 bg-secondary/50 text-sm placeholder:text-muted-foreground focus-visible:ring-primary"
            />
            <Button
              type="submit"
              size="icon"
              disabled={!inputValue.trim()}
              className="h-10 w-10 bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </form>
      </Card>

      {/* Back to Top Button (optional enhancement) */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-6 left-6 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-border/50 bg-card/80 text-muted-foreground backdrop-blur-sm transition-all hover:border-primary hover:text-primary"
        aria-label="Back to top"
      >
        <ChevronUp className="h-5 w-5" />
      </button>
    </>
  )
}
