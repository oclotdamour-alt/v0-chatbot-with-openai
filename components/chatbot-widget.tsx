"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MessageCircle, X, Send, Terminal, ChevronUp } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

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
    content: "Welcome traveler. I am Chronos. I can help you plan your bypass of the grandfather paradox. Which era interests you?",
    timestamp: new Date(),
  },
]

const suggestedQuestions = [
  "Tell me about Paris 1889",
  "Is time travel safe?",
  "What about dinosaurs?",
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

    setTimeout(() => {
      const botResponses: Record<string, string> = {
        "Tell me about Paris 1889":
          "ACCESSING TEMPORAL DATABASE... Paris 1889 is one of our safest destinations. You'll witness the World's Fair and the grand unveiling of the Eiffel Tower. Low anachronism risk. Recommended for first-time travelers.",
        "Is time travel safe?":
          "ANALYZING SAFETY PROTOCOLS... Our temporal displacement technology maintains a 99.9% paradox prevention rate. All travelers are equipped with emergency recall beacons and are monitored by our Timeline Integrity Department.",
        "What about dinosaurs?":
          "WARNING: HIGH RISK DESTINATION. The Cretaceous Era is classified as an extreme adventure. Strict observation-only protocols apply. You will remain within a temporal bubble at all times. Do you wish to proceed with booking?",
      }

      const botMessage: Message = {
        id: messages.length + 2,
        type: "bot",
        content:
          botResponses[content] ||
          "PROCESSING QUERY... I can assist with destination information, safety protocols, booking inquiries, and paradox prevention guidelines. Please specify your temporal interests.",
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
      <motion.button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-primary to-primary/80 text-primary-foreground shadow-lg transition-all duration-300 hover:scale-105 ${
          isOpen ? "scale-0 opacity-0" : "scale-100 opacity-100"
        }`}
        aria-label="Open chat"
        whileHover={{ boxShadow: "0 0 30px rgba(59, 130, 246, 0.5)" }}
      >
        <Terminal className="h-6 w-6" />
        <span className="absolute h-full w-full animate-ping rounded-full bg-primary opacity-20" />
      </motion.button>

      {/* Chat Window - Terminal Style */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 z-50 w-[400px] max-w-[calc(100vw-3rem)] overflow-hidden rounded-lg border border-white/10 bg-background/95 shadow-2xl backdrop-blur-xl"
          >
            {/* Terminal Header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-secondary/50 px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <button
                    onClick={() => setIsOpen(false)}
                    className="h-3 w-3 rounded-full bg-red-500 transition-opacity hover:opacity-80"
                    aria-label="Close"
                  />
                  <div className="h-3 w-3 rounded-full bg-yellow-500" />
                  <div className="h-3 w-3 rounded-full bg-green-500" />
                </div>
                <span className="font-mono text-xs text-muted-foreground">
                  chronos_terminal_v2.1
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                </span>
                <span className="font-mono text-xs text-green-400">ONLINE</span>
              </div>
            </div>

            {/* Messages */}
            <div className="h-80 overflow-y-auto p-4 font-mono text-sm">
              <div className="flex flex-col gap-4">
                {/* System Init Message */}
                <div className="text-xs text-muted-foreground">
                  <span className="text-primary">[SYSTEM]</span> Initializing temporal communication protocol...
                </div>
                <div className="text-xs text-green-400">
                  <span className="text-primary">[SYSTEM]</span> Connection established.
                </div>

                {messages.map((message) => (
                  <div key={message.id} className="flex flex-col gap-1">
                    <div className="flex items-start gap-2">
                      <span className={message.type === "user" ? "text-accent" : "text-primary"}>
                        {message.type === "user" ? "[USER]" : "[CHRONOS]"}
                      </span>
                      <p className="flex-1 text-foreground/90 leading-relaxed">
                        {message.content}
                      </p>
                    </div>
                    <span className="ml-auto text-[10px] text-muted-foreground">
                      {message.timestamp.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                ))}

                {/* Typing Indicator */}
                {isTyping && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <span className="text-primary">[CHRONOS]</span>
                    <span className="flex items-center gap-1">
                      Processing
                      <span className="inline-flex gap-0.5">
                        <span className="h-1 w-1 animate-bounce rounded-full bg-primary" style={{ animationDelay: "0ms" }} />
                        <span className="h-1 w-1 animate-bounce rounded-full bg-primary" style={{ animationDelay: "150ms" }} />
                        <span className="h-1 w-1 animate-bounce rounded-full bg-primary" style={{ animationDelay: "300ms" }} />
                      </span>
                    </span>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>
            </div>

            {/* Suggested Questions */}
            {messages.length <= 2 && !isTyping && (
              <div className="border-t border-white/10 p-3">
                <p className="mb-2 font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
                  Quick Commands:
                </p>
                <div className="flex flex-wrap gap-2">
                  {suggestedQuestions.map((question) => (
                    <button
                      key={question}
                      onClick={() => handleSendMessage(question)}
                      className="rounded border border-white/10 bg-secondary/50 px-2 py-1 font-mono text-xs text-muted-foreground transition-all hover:border-primary/50 hover:text-foreground"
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
              className="border-t border-white/10 p-3"
            >
              <div className="flex items-center gap-2 rounded border border-white/10 bg-secondary/30 px-3 py-2">
                <span className="font-mono text-xs text-primary">{">"}</span>
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Enter command..."
                  className="flex-1 border-0 bg-transparent p-0 font-mono text-sm placeholder:text-muted-foreground focus-visible:ring-0"
                />
                <Button
                  type="submit"
                  size="icon"
                  variant="ghost"
                  disabled={!inputValue.trim()}
                  className="h-6 w-6 text-primary hover:bg-primary/10 disabled:opacity-30"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Back to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-6 left-6 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-background/80 text-muted-foreground backdrop-blur-sm transition-all hover:border-primary/50 hover:text-primary"
        aria-label="Back to top"
      >
        <ChevronUp className="h-5 w-5" />
      </button>
    </>
  )
}
