import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { DestinationCards } from "@/components/destination-cards"
import { ChatbotWidget } from "@/components/chatbot-widget"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <section id="destinations">
        <DestinationCards />
      </section>
      <Footer />
      <ChatbotWidget />
    </main>
  )
}
