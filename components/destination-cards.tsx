"use client"

import { useState } from "react"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, MapPin, Clock, ArrowRight } from "lucide-react"

interface Destination {
  id: number
  era: string
  title: string
  location: string
  year: string
  duration: string
  price: string
  image: string
  description: string
}

const destinations: Destination[] = [
  {
    id: 1,
    era: "Ancient World",
    title: "The Golden Age of Egypt",
    location: "Giza, Egypt",
    year: "2560 BCE",
    duration: "7 Days",
    price: "From $2.4M",
    image: "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?q=80&w=2070&auto=format&fit=crop",
    description: "Witness the construction of the Great Pyramid and dine with pharaohs in their magnificent palaces.",
  },
  {
    id: 2,
    era: "Renaissance",
    title: "Florence at its Peak",
    location: "Florence, Italy",
    year: "1504 CE",
    duration: "5 Days",
    price: "From $1.8M",
    image: "https://images.unsplash.com/photo-1543429257-3eb0b65d9c58?q=80&w=2070&auto=format&fit=crop",
    description: "Meet Leonardo da Vinci, attend Medici galas, and witness the unveiling of the David.",
  },
  {
    id: 3,
    era: "Roaring Twenties",
    title: "Jazz Age New York",
    location: "New York, USA",
    year: "1925 CE",
    duration: "4 Days",
    price: "From $950K",
    image: "https://images.unsplash.com/photo-1514565131-fce0801e5785?q=80&w=2056&auto=format&fit=crop",
    description: "Experience the glamour of speakeasies, attend a Gatsby-esque soirée, and feel the birth of modern America.",
  },
]

export function DestinationCards() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  return (
    <section className="relative bg-background px-4 py-24 md:py-32">
      {/* Section Header */}
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary" />
            <span className="text-xs tracking-[0.3em] text-primary uppercase">
              Featured Destinations
            </span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary" />
          </div>
          <h2 className="mb-4 font-serif text-4xl font-light text-foreground md:text-5xl lg:text-6xl text-balance">
            Curated Temporal Journeys
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground text-pretty">
            Each destination is meticulously researched and prepared to ensure an 
            authentic yet luxurious experience across time.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {destinations.map((destination) => (
            <Card
              key={destination.id}
              className="group relative overflow-hidden border-border/50 bg-card transition-all duration-500 hover:border-primary/50"
              onMouseEnter={() => setHoveredId(destination.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Image Container */}
              <div className="relative h-72 overflow-hidden">
                <Image
                  src={destination.image}
                  alt={destination.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                
                {/* Era Badge */}
                <div className="absolute left-4 top-4">
                  <span className="rounded-full border border-primary/30 bg-background/80 px-3 py-1 text-xs tracking-wider text-primary backdrop-blur-sm">
                    {destination.era}
                  </span>
                </div>

                {/* Price Badge */}
                <div className="absolute right-4 top-4">
                  <span className="rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                    {destination.price}
                  </span>
                </div>
              </div>

              <CardContent className="relative p-6">
                {/* Title */}
                <h3 className="mb-2 font-serif text-2xl font-light text-card-foreground">
                  {destination.title}
                </h3>

                {/* Description */}
                <p className="mb-4 text-sm text-muted-foreground line-clamp-2">
                  {destination.description}
                </p>

                {/* Meta Information */}
                <div className="mb-6 flex flex-wrap gap-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-primary" />
                    <span>{destination.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-primary" />
                    <span>{destination.year}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-primary" />
                    <span>{destination.duration}</span>
                  </div>
                </div>

                {/* CTA Button */}
                <Button
                  variant="outline"
                  className="w-full border-primary/30 text-foreground transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:border-primary group/btn"
                >
                  <span>View Journey</span>
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                </Button>

                {/* Hover Glow Effect */}
                <div
                  className={`absolute -bottom-20 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl transition-opacity duration-500 ${
                    hoveredId === destination.id ? "opacity-100" : "opacity-0"
                  }`}
                />
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-12 text-center">
          <Button
            variant="ghost"
            className="text-primary hover:bg-primary/10 hover:text-primary"
          >
            Explore All Destinations
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Background Decoration */}
      <div className="absolute left-0 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
    </section>
  )
}
