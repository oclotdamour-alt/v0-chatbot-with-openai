"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { ChevronDown, Play, Pause } from "lucide-react"

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(true)

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        setIsPlaying(false)
      })
    }
  }, [])

  const toggleVideo = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Video Background */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
        poster="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop"
      >
        <source
          src="https://cdn.coverr.co/videos/coverr-time-lapse-of-stars-5734/1080p.mp4"
          type="video/mp4"
        />
      </video>

      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background" />

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
        {/* Logo / Brand */}
        <div className="mb-8 animate-fade-in">
          <div className="mb-2 flex items-center justify-center gap-3">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-primary" />
            <span className="text-xs tracking-[0.4em] text-primary uppercase">
              Est. 2147
            </span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-primary" />
          </div>
        </div>

        {/* Main Heading */}
        <h1 className="mb-6 font-serif text-5xl font-light tracking-tight text-foreground md:text-7xl lg:text-8xl">
          <span className="block text-balance">Journey Through</span>
          <span className="block text-primary">Time</span>
        </h1>

        {/* Tagline */}
        <p className="mb-10 max-w-2xl text-lg text-muted-foreground md:text-xl text-pretty">
          Experience history&apos;s most magnificent moments with unparalleled luxury. 
          Bespoke temporal voyages curated for the discerning traveler.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col gap-4 sm:flex-row">
          <Button
            size="lg"
            className="bg-primary px-8 text-primary-foreground hover:bg-primary/90 transition-all duration-300"
          >
            Begin Your Journey
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="border-primary/30 px-8 text-foreground hover:bg-primary/10 hover:border-primary transition-all duration-300"
          >
            Explore Destinations
          </Button>
        </div>

        {/* Video Control */}
        <button
          onClick={toggleVideo}
          className="absolute bottom-32 left-8 flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
          aria-label={isPlaying ? "Pause video" : "Play video"}
        >
          {isPlaying ? (
            <Pause className="h-4 w-4" />
          ) : (
            <Play className="h-4 w-4" />
          )}
          <span className="hidden sm:inline">{isPlaying ? "Pause" : "Play"}</span>
        </button>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="h-8 w-8 text-primary/60" />
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute left-0 top-0 h-32 w-32 border-l border-t border-primary/20" />
      <div className="absolute right-0 top-0 h-32 w-32 border-r border-t border-primary/20" />
      <div className="absolute bottom-0 left-0 h-32 w-32 border-b border-l border-primary/20" />
      <div className="absolute bottom-0 right-0 h-32 w-32 border-b border-r border-primary/20" />
    </section>
  )
}
