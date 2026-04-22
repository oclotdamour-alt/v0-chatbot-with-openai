import { Clock } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-card/50">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-12 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="mb-4 flex items-center gap-2">
              <div className="h-8 w-8 rounded-full border border-primary/50 flex items-center justify-center">
                <div className="h-4 w-4 rounded-full bg-primary/80" />
              </div>
              <span className="font-serif text-xl tracking-wide text-foreground">
                Chronos <span className="text-primary">Luxe</span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              The world&apos;s most exclusive time travel experiences, curated for 
              the discerning traveler since 2147.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-sm font-medium text-foreground">
              Destinations
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="transition-colors hover:text-primary">
                  Ancient Civilizations
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-primary">
                  Renaissance Era
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-primary">
                  Industrial Age
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-primary">
                  Modern Classics
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="mb-4 text-sm font-medium text-foreground">
              Company
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="transition-colors hover:text-primary">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-primary">
                  Our Technology
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-primary">
                  Safety Protocols
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-primary">
                  Careers
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-sm font-medium text-foreground">
              Contact
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                <span>Available across all timelines</span>
              </li>
              <li>
                <a
                  href="mailto:concierge@chronosluxe.time"
                  className="transition-colors hover:text-primary"
                >
                  concierge@chronosluxe.time
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-primary">
                  +∞ (2147) LUXE-TIME
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/50 pt-8 md:flex-row">
          <p className="text-xs text-muted-foreground">
            © 2147 Chronos Luxe. All rights reserved across all timelines.
          </p>
          <div className="flex gap-6 text-xs text-muted-foreground">
            <a href="#" className="transition-colors hover:text-primary">
              Privacy Policy
            </a>
            <a href="#" className="transition-colors hover:text-primary">
              Temporal Terms
            </a>
            <a href="#" className="transition-colors hover:text-primary">
              Paradox Waiver
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
