"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Shuffle, User, MapPin, Briefcase, Copy, Check } from "lucide-react"
import { motion } from "framer-motion"
import { useLanguage } from "@/lib/language-context"

interface Identity {
  name: string
  origin: string
  occupation: string
  era: string
}

const firstNames = [
  "Sebastian", "Arabella", "Cornelius", "Beatrice", "Maximilian", "Cordelia",
  "Augustus", "Evangeline", "Theodore", "Ophelia", "Leopold", "Seraphina",
  "Reginald", "Genevieve", "Bartholomew", "Isadora", "Archibald", "Clementine",
]

const lastNames = [
  "Blackwood", "Ravencroft", "Ashworth", "Pemberton", "Kensington", "Whitmore",
  "Harrington", "Thornwood", "Westbrook", "Fairfax", "Montague", "Sinclair",
  "Beaumont", "Worthington", "Aldridge", "Cromwell", "Fitzgerald", "Lancaster",
]

const origins: Record<string, string[]> = {
  fr: [
    "Londres, Angleterre", "Vienne, Autriche", "Paris, France", "Boston, Massachusetts",
    "Édimbourg, Écosse", "Florence, Italie", "Munich, Bavière", "Amsterdam, Pays-Bas",
    "Madrid, Espagne", "Dublin, Irlande", "Copenhague, Danemark", "Prague, Bohême",
  ],
  en: [
    "London, England", "Vienna, Austria", "Paris, France", "Boston, Massachusetts",
    "Edinburgh, Scotland", "Florence, Italy", "Munich, Bavaria", "Amsterdam, Netherlands",
    "Madrid, Spain", "Dublin, Ireland", "Copenhagen, Denmark", "Prague, Bohemia",
  ],
}

const occupations: Record<string, string[]> = {
  fr: [
    "Inventeur Excentrique", "Riche Marchand", "Érudit Itinérant", "Collectionneur d'Art",
    "Diplomate Étranger", "Amiral à la Retraite", "Médecin Renommé", "Antiquaire Mystérieux",
    "Mécène d'Opéra", "Baron des Chemins de Fer", "Explorateur Botaniste", "Architecte de Cour",
  ],
  en: [
    "Eccentric Inventor", "Wealthy Merchant", "Traveling Scholar", "Art Collector",
    "Foreign Diplomat", "Retired Admiral", "Renowned Physician", "Mysterious Antiquarian",
    "Opera Patron", "Railway Baron", "Botanical Explorer", "Court Architect",
  ],
}

const eras: Record<string, string[]> = {
  fr: [
    "Ère Victorienne", "Période Renaissance", "Âge Doré", "Belle Époque",
    "Révolution Industrielle", "Siècle des Lumières", "Années Folles", "Période Coloniale",
  ],
  en: [
    "Victorian Era", "Renaissance Period", "Gilded Age", "Belle Époque",
    "Industrial Revolution", "Enlightenment Era", "Roaring Twenties", "Colonial Period",
  ],
}

function generateRandomIdentity(lang: "fr" | "en"): Identity {
  return {
    name: `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`,
    origin: origins[lang][Math.floor(Math.random() * origins[lang].length)],
    occupation: occupations[lang][Math.floor(Math.random() * occupations[lang].length)],
    era: eras[lang][Math.floor(Math.random() * eras[lang].length)],
  }
}

export function IdentityGenerator() {
  const { t, language } = useLanguage()
  const [identity, setIdentity] = useState<Identity | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleGenerate = () => {
    setIsGenerating(true)
    setTimeout(() => {
      setIdentity(generateRandomIdentity(language))
      setIsGenerating(false)
    }, 800)
  }

  const handleCopy = () => {
    if (!identity) return
    const text = `${t.fullName}: ${identity.name}\n${t.placeOfOrigin}: ${identity.origin}\n${t.coverOccupation}: ${identity.occupation}\n${t.suggestedEra}: ${identity.era}`
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="agency" className="relative px-4 py-24 md:py-32">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
            <User className="h-4 w-4 text-accent" />
            <span className="font-mono text-xs tracking-wider text-muted-foreground">
              {t.identityGenerator}
            </span>
          </div>
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl lg:text-5xl text-balance">
            {t.travelerIdentity.split(" ").slice(0, -1).join(" ")}{" "}
            <span className="gradient-text">{t.travelerIdentity.split(" ").slice(-1)[0]}</span>
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-muted-foreground text-pretty">
            {t.identityDescription}
          </p>

          <Button
            size="lg"
            onClick={handleGenerate}
            disabled={isGenerating}
            className="bg-gradient-to-r from-primary to-primary/80 font-mono text-primary-foreground transition-all hover:scale-105"
          >
            <Shuffle className={`mr-2 h-5 w-5 ${isGenerating ? "animate-spin" : ""}`} />
            {isGenerating ? t.generating : t.generateIdentity}
          </Button>
        </motion.div>

        {/* Identity Card */}
        {identity && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="mt-12"
          >
            <Card className="relative overflow-hidden border-white/10 bg-card/50 backdrop-blur-sm">
              {/* Header */}
              <div className="border-b border-white/10 bg-secondary/30 px-6 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-r from-primary to-accent p-[2px]">
                      <div className="flex h-full w-full items-center justify-center rounded-full bg-background">
                        <User className="h-5 w-5 text-foreground" />
                      </div>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        {t.temporalIdCard}
                      </p>
                      <p className="font-mono text-xs text-primary">ID-{Math.random().toString(36).slice(2, 10).toUpperCase()}</p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleCopy}
                    className="font-mono text-xs text-muted-foreground hover:text-foreground"
                  >
                    {copied ? (
                      <Check className="mr-1 h-3 w-3 text-green-400" />
                    ) : (
                      <Copy className="mr-1 h-3 w-3" />
                    )}
                    {copied ? (language === "fr" ? "Copié" : "Copied") : (language === "fr" ? "Copier" : "Copy")}
                  </Button>
                </div>
              </div>

              <CardContent className="p-6">
                <div className="grid gap-6 md:grid-cols-2">
                  {/* Name */}
                  <div>
                    <p className="mb-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      {t.fullName}
                    </p>
                    <p className="text-xl font-bold text-foreground">{identity.name}</p>
                  </div>

                  {/* Era */}
                  <div>
                    <p className="mb-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      {t.suggestedEra}
                    </p>
                    <p className="text-xl font-bold gradient-text">{identity.era}</p>
                  </div>

                  {/* Origin */}
                  <div className="flex items-start gap-2">
                    <MapPin className="mt-1 h-4 w-4 text-primary" />
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        {t.placeOfOrigin}
                      </p>
                      <p className="text-foreground">{identity.origin}</p>
                    </div>
                  </div>

                  {/* Occupation */}
                  <div className="flex items-start gap-2">
                    <Briefcase className="mt-1 h-4 w-4 text-accent" />
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        {t.coverOccupation}
                      </p>
                      <p className="text-foreground">{identity.occupation}</p>
                    </div>
                  </div>
                </div>

                {/* Warning */}
                <div className="mt-6 rounded border border-yellow-500/30 bg-yellow-500/10 px-4 py-3">
                  <p className="font-mono text-xs text-yellow-400">
                    {t.identityNotice}
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>

      {/* Background */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/5 blur-[150px]" />
    </section>
  )
}
