"use client"

import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { DestinationCards } from "@/components/destination-cards"
import { IdentityGenerator } from "@/components/identity-generator"
import { ChatbotWidget } from "@/components/chatbot-widget"
import { Footer } from "@/components/footer"
import { StarfieldBackground } from "@/components/starfield-background"
import { LanguageProvider } from "@/lib/language-context"

export default function Home() {
  return (
    <LanguageProvider>
      <main className="relative min-h-screen">
        <StarfieldBackground />
        <Header />
        <HeroSection />
        <DestinationCards />
        <IdentityGenerator />
        <Footer />
        <ChatbotWidget />
      </main>
    </LanguageProvider>
  )
}
