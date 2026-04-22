"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Terminal, Send, ChevronUp } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useLanguage } from "@/lib/language-context"

interface Message {
  id: number
  type: "user" | "bot"
  content: string
  timestamp: Date
}

export function ChatbotWidget() {
  const { t, language } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Reset messages when language changes or chat opens
  useEffect(() => {
    setMessages([
      {
        id: 1,
        type: "bot",
        content: t.chronosGreeting,
        timestamp: new Date(),
      },
    ])
  }, [language, t.chronosGreeting])

  const suggestedQuestions = language === "fr" 
    ? ["Parlez-moi de Paris 1889", "Le voyage est-il sûr ?", "Et les dinosaures ?"]
    : ["Tell me about Paris 1889", "Is time travel safe?", "What about dinosaurs?"]

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async (content: string) => {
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

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: content.trim(),
          language,
        }),
      })

      const data = await response.json()

      const botMessage: Message = {
        id: messages.length + 2,
        type: "bot",
        content: data.reply || t.processingQuery,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, botMessage])
    } catch (error) {
      const errorMessage: Message = {
        id: messages.length + 2,
        type: "bot",
        content: language === "fr" 
          ? "ERREUR DE CONNEXION TEMPORELLE. Veuillez réessayer." 
          : "TEMPORAL CONNECTION ERROR. Please try again.",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsTyping(false)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    handleSendMessage(inputValue)
  }

  return (
    <>
      {/* Chat Widget Button - Holographic Style */}
      <motion.button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-primary via-accent to-primary text-primary-foreground shadow-lg transition-all duration-300 hover:scale-105 ${
          isOpen ? "scale-0 opacity-0" : "scale-100 opacity-100"
        }`}
        aria-label="Open chat"
        whileHover={{ boxShadow: "0 0 40px rgba(59, 130, 246, 0.6), 0 0 80px rgba(212, 169, 68, 0.3)" }}
        style={{
          backgroundSize: "200% 100%",
          animation: "holographic-shift 3s ease-in-out infinite",
        }}
      >
        <Terminal className="h-6 w-6" />
        <span className="absolute h-full w-full animate-ping rounded-full bg-primary opacity-20" />
      </motion.button>

      {/* Chat Window - Holographic Terminal Style */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 z-50 w-[420px] max-w-[calc(100vw-3rem)] overflow-hidden rounded-xl shadow-2xl"
            style={{
              background: "linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(10, 10, 12, 0.95) 50%, rgba(212, 169, 68, 0.1) 100%)",
              border: "1px solid rgba(59, 130, 246, 0.3)",
              boxShadow: "0 0 40px rgba(59, 130, 246, 0.2), 0 0 80px rgba(212, 169, 68, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.1)",
            }}
          >
            {/* Holographic Scanline Effect */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-10">
              <div 
                className="absolute inset-0"
                style={{
                  background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(59, 130, 246, 0.1) 2px, rgba(59, 130, 246, 0.1) 4px)",
                }}
              />
            </div>

            {/* Terminal Header */}
            <div 
              className="relative flex items-center justify-between px-4 py-3"
              style={{
                background: "linear-gradient(90deg, rgba(59, 130, 246, 0.2) 0%, rgba(20, 20, 24, 0.9) 50%, rgba(212, 169, 68, 0.2) 100%)",
                borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
              }}
            >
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
                <span className="font-mono text-xs text-primary/80">
                  chronos_hologram_v3.0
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
            <div className="relative h-80 overflow-y-auto p-4 font-mono text-sm">
              <div className="flex flex-col gap-4">
                {/* System Init Message */}
                <div className="text-xs text-muted-foreground">
                  <span className="text-primary">[SYSTEM]</span>{" "}
                  {language === "fr" ? "Initialisation du protocole de communication temporelle..." : "Initializing temporal communication protocol..."}
                </div>
                <div className="text-xs text-green-400">
                  <span className="text-primary">[SYSTEM]</span>{" "}
                  {language === "fr" ? "Connexion établie." : "Connection established."}
                </div>

                {messages.map((message) => (
                  <motion.div 
                    key={message.id} 
                    className="flex flex-col gap-1"
                    initial={{ opacity: 0, x: message.type === "user" ? 20 : -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex items-start gap-2">
                      <span className={message.type === "user" ? "text-accent" : "text-primary"}>
                        {message.type === "user" ? "[USER]" : "[CHRONOS]"}
                      </span>
                      <p 
                        className="flex-1 leading-relaxed"
                        style={{
                          color: message.type === "bot" ? "rgba(59, 130, 246, 0.9)" : "rgba(245, 245, 247, 0.9)",
                          textShadow: message.type === "bot" ? "0 0 10px rgba(59, 130, 246, 0.3)" : "none",
                        }}
                      >
                        {message.content}
                      </p>
                    </div>
                    <span className="ml-auto text-[10px] text-muted-foreground">
                      {message.timestamp.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </motion.div>
                ))}

                {/* Typing Indicator */}
                {isTyping && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <span className="text-primary">[CHRONOS]</span>
                    <span className="flex items-center gap-1">
                      {language === "fr" ? "Traitement" : "Processing"}
                      <span className="inline-flex gap-0.5">
                        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary" style={{ animationDelay: "0ms" }} />
                        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary" style={{ animationDelay: "150ms" }} />
                        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary" style={{ animationDelay: "300ms" }} />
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
                  {t.quickCommands}
                </p>
                <div className="flex flex-wrap gap-2">
                  {suggestedQuestions.map((question) => (
                    <button
                      key={question}
                      onClick={() => handleSendMessage(question)}
                      className="rounded border border-primary/30 bg-primary/5 px-2 py-1 font-mono text-xs text-primary/80 transition-all hover:border-primary hover:bg-primary/10 hover:text-primary"
                      style={{
                        boxShadow: "0 0 10px rgba(59, 130, 246, 0.1)",
                      }}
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
              style={{
                background: "linear-gradient(90deg, rgba(59, 130, 246, 0.05) 0%, transparent 50%, rgba(212, 169, 68, 0.05) 100%)",
              }}
            >
              <div 
                className="flex items-center gap-2 rounded-lg px-3 py-2"
                style={{
                  background: "rgba(31, 31, 36, 0.8)",
                  border: "1px solid rgba(59, 130, 246, 0.2)",
                  boxShadow: "inset 0 0 20px rgba(59, 130, 246, 0.05)",
                }}
              >
                <span className="font-mono text-sm text-primary">{">"}</span>
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={t.enterCommand}
                  className="flex-1 border-0 bg-transparent p-0 font-mono text-sm text-primary/90 placeholder:text-muted-foreground focus-visible:ring-0"
                  style={{ caretColor: "#3b82f6" }}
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

      {/* Holographic animation keyframes */}
      <style jsx global>{`
        @keyframes holographic-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
      `}</style>
    </>
  )
}
