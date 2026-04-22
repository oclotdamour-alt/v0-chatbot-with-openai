"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Zap, Globe } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useLanguage } from "@/lib/language-context"
import { BookingModule } from "@/components/booking-module"

export function Header() {
  const { language, setLanguage, t } = useLanguage()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const navLinks = [
    { name: t.destinations, href: "#destinations" },
    { name: t.agency, href: "#agency" },
    { name: t.booking, href: "#booking" },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const toggleLanguage = () => {
    setLanguage(language === "fr" ? "en" : "fr")
  }

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-background/20 py-3 backdrop-blur-xl border-b border-white/10"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3">
          <div className="relative h-10 w-10">
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary to-accent opacity-20 blur-md" />
            <div className="relative flex h-10 w-10 items-center justify-center rounded-full border border-primary/30 bg-background/50 backdrop-blur-sm">
              <Zap className="h-5 w-5 text-primary" />
            </div>
          </div>
          <span className="font-mono text-lg font-semibold tracking-tight">
            <span className="gradient-text">TimeTravel</span>
            <span className="text-muted-foreground"> Agency</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-background/20 px-2 py-1.5 backdrop-blur-xl md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm text-muted-foreground transition-all hover:bg-white/5 hover:text-foreground"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right Side Controls */}
        <div className="hidden items-center gap-3 md:flex">
          {/* Language Toggle */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-2 rounded-full border border-white/10 bg-background/20 px-3 py-1.5 font-mono text-xs text-muted-foreground backdrop-blur-sm transition-all hover:border-primary/50 hover:text-foreground"
          >
            <Globe className="h-3.5 w-3.5" />
            <span className="font-semibold">{language.toUpperCase()}</span>
          </button>

          {/* Status Indicator */}
          <div className="flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
            </span>
            <span className="font-mono text-xs text-green-400">{t.systemStatus}</span>
          </div>

          {/* Book Now Button */}
          <BookingModule />
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-3 md:hidden">
          {/* Mobile Language Toggle */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 rounded-full border border-white/10 bg-background/20 px-2.5 py-1.5 font-mono text-xs text-muted-foreground backdrop-blur-sm"
          >
            <Globe className="h-3.5 w-3.5" />
            <span className="font-semibold">{language.toUpperCase()}</span>
          </button>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-foreground"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute left-0 right-0 top-full border-b border-white/10 bg-background/95 backdrop-blur-xl md:hidden"
          >
            <nav className="flex flex-col gap-2 p-6">
              {/* Mobile Status */}
              <div className="mb-4 flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-3 py-2 self-start">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                </span>
                <span className="font-mono text-xs text-green-400">{t.systemStatus}</span>
              </div>
              
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="rounded-lg px-4 py-3 text-lg text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
                >
                  {link.name}
                </a>
              ))}
              <div className="mt-4">
                <BookingModule />
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
