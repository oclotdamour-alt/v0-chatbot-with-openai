"use client"

import { Zap } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function Footer() {
  const { t } = useLanguage()

  const footerLinks = {
    destinations: [
      { name: t.paris1889, href: "#" },
      { name: t.cretaceous, href: "#" },
      { name: t.florence1504, href: "#" },
      { name: t.allDestinations, href: "#destinations" },
    ],
    company: [
      { name: t.aboutUs, href: "#agency" },
      { name: t.safetyProtocols, href: "#" },
      { name: t.careers, href: "#" },
      { name: t.press, href: "#" },
    ],
    legal: [
      { name: t.temporalLiabilityWaiver, href: "#" },
      { name: t.paradoxPreventionPolicy, href: "#" },
      { name: t.privacyInTime, href: "#" },
      { name: t.termsOfTravel, href: "#" },
    ],
  }

  return (
    <footer id="booking" className="relative border-t border-white/10 bg-background">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#" className="mb-4 flex items-center gap-3">
              <div className="relative h-10 w-10">
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary to-accent opacity-20 blur-md" />
                <div className="relative flex h-10 w-10 items-center justify-center rounded-full border border-primary/30 bg-background/50">
                  <Zap className="h-5 w-5 text-primary" />
                </div>
              </div>
              <span className="font-mono text-lg font-semibold">
                <span className="gradient-text">TimeTravel</span>
                <span className="text-muted-foreground"> Agency</span>
              </span>
            </a>
            <p className="mb-6 text-sm text-muted-foreground text-pretty">
              {t.heroSubtitle}
            </p>
            <div className="flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1.5 self-start w-fit">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
              </span>
              <span className="font-mono text-xs text-green-400">{t.allSystemsOperational}</span>
            </div>
          </div>

          {/* Destinations */}
          <div>
            <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
              {t.destinations}
            </h3>
            <ul className="space-y-3">
              {footerLinks.destinations.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
              {t.agency}
            </h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
              Legal
            </h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row">
          <p className="font-mono text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} {t.copyright}
          </p>
          <p className="font-mono text-xs text-muted-foreground">
            {t.certifications}
          </p>
        </div>
      </div>

      {/* Background Glow */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-40 w-full -translate-x-1/2 bg-gradient-to-t from-primary/5 to-transparent" />
    </footer>
  )
}
