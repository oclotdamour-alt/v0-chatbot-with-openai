"use client"

import { useState } from "react"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { AlertTriangle, Clock, Compass, X } from "lucide-react"
import { motion } from "framer-motion"

interface Destination {
  id: number
  era: string
  title: string
  year: string
  image: string
  style: string
  colorTone: string
  dangerLevel: "Low" | "Medium" | "High"
  survivalTips: string[]
  keyEvents: string[]
  anachronismRisk: number
}

const destinations: Destination[] = [
  {
    id: 1,
    era: "Industrial Revolution",
    title: "Paris 1889",
    year: "1889 CE",
    image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=2020&auto=format&fit=crop",
    style: "Steampunk / Industrial",
    colorTone: "sepia",
    dangerLevel: "Low",
    survivalTips: [
      "Carry period-appropriate currency (francs)",
      "Learn basic French phrases",
      "Avoid discussing future technologies",
      "Dress in Victorian-era attire",
    ],
    keyEvents: [
      "World's Fair - Exposition Universelle",
      "Eiffel Tower inauguration",
      "Moulin Rouge opening night",
    ],
    anachronismRisk: 25,
  },
  {
    id: 2,
    era: "Prehistoric",
    title: "Cretaceous Era",
    year: "66 Million BCE",
    image: "https://images.unsplash.com/photo-1500479694472-551d1fb6258d?q=80&w=2069&auto=format&fit=crop",
    style: "Jungle / Wild",
    colorTone: "green",
    dangerLevel: "High",
    survivalTips: [
      "Stay inside the temporal bubble at all times",
      "Do not touch any wildlife - butterfly effect risk",
      "Carry emergency recall beacon",
      "Avoid the Tyrannosaurus hunting grounds",
    ],
    keyEvents: [
      "Peak dinosaur diversity period",
      "First flowering plants emergence",
      "Continental drift active phase",
    ],
    anachronismRisk: 95,
  },
  {
    id: 3,
    era: "Renaissance",
    title: "Florence 1504",
    year: "1504 CE",
    image: "https://images.unsplash.com/photo-1543429257-3eb0b65d9c58?q=80&w=2070&auto=format&fit=crop",
    style: "Art / Renaissance",
    colorTone: "warm",
    dangerLevel: "Medium",
    survivalTips: [
      "Secure a patron identity before arrival",
      "Avoid political discussions about the Medici",
      "Carry a letter of introduction",
      "Learn basic Italian and Latin",
    ],
    keyEvents: [
      "Michelangelo's David unveiling",
      "Leonardo da Vinci active in the city",
      "Height of Florentine art patronage",
    ],
    anachronismRisk: 45,
  },
]

const dangerColors = {
  Low: "text-green-400 border-green-400/30 bg-green-400/10",
  Medium: "text-yellow-400 border-yellow-400/30 bg-yellow-400/10",
  High: "text-red-400 border-red-400/30 bg-red-400/10",
}

export function DestinationCards() {
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null)

  return (
    <section id="destinations" className="relative px-4 py-24 md:py-32">
      {/* Section Header */}
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
            <Compass className="h-4 w-4 text-primary" />
            <span className="font-mono text-xs tracking-wider text-muted-foreground">
              DESTINATION GALLERY
            </span>
          </div>
          <h2 className="mb-4 text-4xl font-bold text-foreground md:text-5xl lg:text-6xl text-balance">
            Choose Your <span className="gradient-text">Era</span>
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground text-pretty">
            Each destination has been meticulously researched and prepared for your temporal journey.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {destinations.map((destination, index) => (
            <motion.div
              key={destination.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <motion.div whileHover={{ scale: 1.03 }} transition={{ duration: 0.3 }}>
                <Card className="group relative overflow-hidden border-white/10 bg-card/50 backdrop-blur-sm transition-all duration-500 hover:border-primary/50">
                  {/* Image Container */}
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={destination.image}
                      alt={destination.title}
                      fill
                      className={`object-cover transition-transform duration-700 group-hover:scale-110 ${
                        destination.colorTone === "sepia" ? "sepia-[0.3]" : ""
                      } ${destination.colorTone === "green" ? "saturate-[1.2]" : ""}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />

                    {/* Era Badge */}
                    <div className="absolute left-4 top-4">
                      <span className="rounded-full border border-white/20 bg-background/60 px-3 py-1 font-mono text-xs tracking-wider text-foreground backdrop-blur-sm">
                        {destination.era}
                      </span>
                    </div>

                    {/* Danger Level Badge */}
                    <div className="absolute right-4 top-4">
                      <span className={`flex items-center gap-1 rounded-full border px-3 py-1 font-mono text-xs ${dangerColors[destination.dangerLevel]}`}>
                        <AlertTriangle className="h-3 w-3" />
                        {destination.dangerLevel}
                      </span>
                    </div>
                  </div>

                  <CardContent className="relative p-6">
                    {/* Title */}
                    <h3 className="mb-2 text-2xl font-bold text-card-foreground">
                      {destination.title}
                    </h3>

                    {/* Year & Style */}
                    <div className="mb-4 flex flex-wrap gap-3 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1.5">
                        <Clock className="h-4 w-4 text-primary" />
                        <span className="font-mono">{destination.year}</span>
                      </div>
                    </div>

                    <p className="mb-6 text-sm text-muted-foreground">
                      {destination.style}
                    </p>

                    {/* CTA Button */}
                    <Button
                      variant="outline"
                      onClick={() => setSelectedDestination(destination)}
                      className="w-full border-primary/30 font-mono text-foreground transition-all duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground"
                    >
                      Explore Era
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      <Dialog open={!!selectedDestination} onOpenChange={() => setSelectedDestination(null)}>
        <DialogContent className="max-w-2xl border-white/10 bg-card/95 backdrop-blur-xl">
          <DialogHeader>
            <div className="flex items-start justify-between">
              <div>
                <p className="mb-1 font-mono text-xs text-primary">{selectedDestination?.era}</p>
                <DialogTitle className="text-2xl font-bold">
                  {selectedDestination?.title}
                </DialogTitle>
                <p className="mt-1 font-mono text-sm text-muted-foreground">
                  {selectedDestination?.year}
                </p>
              </div>
            </div>
          </DialogHeader>

          <div className="mt-4 space-y-6">
            {/* Anachronism Risk Gauge */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="font-mono text-sm text-muted-foreground">Anachronism Risk</span>
                <span className="font-mono text-sm font-bold text-foreground">
                  {selectedDestination?.anachronismRisk}%
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-secondary">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    (selectedDestination?.anachronismRisk ?? 0) > 70
                      ? "bg-red-500"
                      : (selectedDestination?.anachronismRisk ?? 0) > 40
                        ? "bg-yellow-500"
                        : "bg-green-500"
                  }`}
                  style={{ width: `${selectedDestination?.anachronismRisk ?? 0}%` }}
                />
              </div>
            </div>

            {/* Survival Tips */}
            <div>
              <h4 className="mb-3 flex items-center gap-2 font-mono text-sm font-semibold text-foreground">
                <AlertTriangle className="h-4 w-4 text-accent" />
                Survival Tips
              </h4>
              <ul className="space-y-2">
                {selectedDestination?.survivalTips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                    {tip}
                  </li>
                ))}
              </ul>
            </div>

            {/* Key Events */}
            <div>
              <h4 className="mb-3 flex items-center gap-2 font-mono text-sm font-semibold text-foreground">
                <Clock className="h-4 w-4 text-primary" />
                Key Historical Events
              </h4>
              <ul className="space-y-2">
                {selectedDestination?.keyEvents.map((event, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" />
                    {event}
                  </li>
                ))}
              </ul>
            </div>

            {/* Book Button */}
            <Button className="w-full bg-gradient-to-r from-primary to-primary/80 font-mono text-primary-foreground">
              Book This Journey
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-primary/10 blur-[150px]" />
      <div className="pointer-events-none absolute -right-40 bottom-1/4 h-96 w-96 rounded-full bg-accent/10 blur-[150px]" />
    </section>
  )
}
