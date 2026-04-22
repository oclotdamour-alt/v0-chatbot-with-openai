"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Rocket, Shield, User, Calendar, Plane, Check, Loader2 } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useLanguage } from "@/lib/language-context"

type SeatClass = "observer" | "merchant" | "timelord"

interface BookingData {
  destination: string
  year: string
  month: string
  day: string
  name: string
  travelers: number
  insurance: boolean
  seatClass: SeatClass
}

const destinationPrices: Record<string, number> = {
  paris1889: 12500,
  cretaceous: 45000,
  florence1504: 18000,
}

const classPriceMultiplier: Record<SeatClass, number> = {
  observer: 1,
  merchant: 2.5,
  timelord: 5,
}

const defaultYears: Record<string, string> = {
  paris1889: "1889",
  cretaceous: "-66000000",
  florence1504: "1504",
}

export function BookingModule() {
  const { t, language } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isConfirmed, setIsConfirmed] = useState(false)
  const [booking, setBooking] = useState<BookingData>({
    destination: "",
    year: "",
    month: "06",
    day: "15",
    name: "",
    travelers: 1,
    insurance: false,
    seatClass: "observer",
  })

  // Update year when destination changes
  useEffect(() => {
    if (booking.destination && defaultYears[booking.destination]) {
      setBooking(prev => ({ ...prev, year: defaultYears[booking.destination] }))
    }
  }, [booking.destination])

  const calculatePrice = () => {
    if (!booking.destination) return 0
    const basePrice = destinationPrices[booking.destination] || 0
    const classMultiplier = classPriceMultiplier[booking.seatClass]
    const insurancePrice = booking.insurance ? 2500 : 0
    return (basePrice * classMultiplier * booking.travelers) + insurancePrice
  }

  const handleLaunch = () => {
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      setIsConfirmed(true)
    }, 3000)
  }

  const handleClose = () => {
    setIsOpen(false)
    setIsConfirmed(false)
    setBooking({
      destination: "",
      year: "",
      month: "06",
      day: "15",
      name: "",
      travelers: 1,
      insurance: false,
      seatClass: "observer",
    })
  }

  const getDestinationLabel = (dest: string) => {
    switch (dest) {
      case "paris1889": return t.paris1889
      case "cretaceous": return t.cretaceous
      case "florence1504": return t.florence1504
      default: return dest
    }
  }

  const getClassLabel = (cls: SeatClass) => {
    switch (cls) {
      case "observer": return `${t.invisibleObserver} (${t.ecoClass})`
      case "merchant": return `${t.localMerchant} (${t.businessClass})`
      case "timelord": return `${t.timeLord} (${t.firstClass})`
      default: return cls
    }
  }

  const formatDate = () => {
    if (!booking.year || !booking.month || !booking.day) return "---"
    return `${booking.day}/${booking.month}/${booking.year}`
  }

  return (
    <>
      {/* Trigger Button - This will be called from header */}
      <Button
        onClick={() => setIsOpen(true)}
        size="sm"
        className="bg-primary/90 font-mono text-sm text-primary-foreground hover:bg-primary"
      >
        {t.bookNow}
      </Button>

      {/* Full-screen Booking Overlay */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="h-[90vh] w-[95vw] max-w-6xl overflow-y-auto border-primary/20 bg-background/98 p-8 backdrop-blur-xl sm:rounded-2xl">
          <DialogHeader>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 w-fit">
              <Rocket className="h-4 w-4 text-primary" />
              <span className="font-mono text-xs tracking-wider text-primary">
                {t.chronosBooking}
              </span>
            </div>
            <DialogTitle className="text-2xl font-bold">
              {t.bookingTitle}
            </DialogTitle>
            <p className="text-muted-foreground">{t.bookingDescription}</p>
          </DialogHeader>

          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-20"
              >
                <div className="relative">
                  <div className="h-32 w-32 animate-spin rounded-full border-4 border-primary/20 border-t-primary" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Rocket className="h-12 w-12 text-primary animate-pulse" />
                  </div>
                </div>
                <p className="mt-6 font-mono text-lg text-foreground">{t.preparingVortex}</p>
                <div className="mt-2 flex gap-1">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-primary" style={{ animationDelay: "0ms" }} />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-primary" style={{ animationDelay: "150ms" }} />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-primary" style={{ animationDelay: "300ms" }} />
                </div>
              </motion.div>
            ) : isConfirmed ? (
              <motion.div
                key="confirmed"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-12"
              >
                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-500/20">
                  <Check className="h-10 w-10 text-green-500" />
                </div>
                <h3 className="mb-2 text-2xl font-bold text-foreground">{t.travelConfirmed}</h3>
                <p className="mb-8 max-w-md text-center text-muted-foreground">
                  {t.confirmationMessage}
                </p>
                
                {/* Confirmation Boarding Pass */}
                <Card className="w-full max-w-md border-green-500/30 bg-card/50">
                  <CardContent className="p-6">
                    <div className="mb-4 border-b border-dashed border-white/20 pb-4">
                      <p className="font-mono text-xs text-muted-foreground">{t.boardingPass}</p>
                      <p className="text-xl font-bold gradient-text">{getDestinationLabel(booking.destination)}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="font-mono text-[10px] text-muted-foreground uppercase">{t.passengerName}</p>
                        <p className="font-semibold text-foreground">{booking.name || "---"}</p>
                      </div>
                      <div>
                        <p className="font-mono text-[10px] text-muted-foreground uppercase">{t.departureDate}</p>
                        <p className="font-semibold text-foreground">{formatDate()}</p>
                      </div>
                      <div>
                        <p className="font-mono text-[10px] text-muted-foreground uppercase">{t.travelClass}</p>
                        <p className="font-semibold text-foreground">{getClassLabel(booking.seatClass).split(" (")[0]}</p>
                      </div>
                      <div>
                        <p className="font-mono text-[10px] text-muted-foreground uppercase">{t.totalPrice}</p>
                        <p className="font-semibold text-accent">{calculatePrice().toLocaleString()} Credits</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Button onClick={handleClose} className="mt-6 font-mono">
                  {t.closeBooking}
                </Button>
              </motion.div>
            ) : (
              <motion.div
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mt-8 grid gap-10 lg:grid-cols-5"
              >
                {/* Form Section */}
                <div className="space-y-8 lg:col-span-3">
                  {/* Destination Selector */}
                  <div className="space-y-2">
                    <Label className="font-mono text-xs uppercase tracking-wider">
                      {t.selectDestination}
                    </Label>
                    <Select
                      value={booking.destination}
                      onValueChange={(value) => setBooking({ ...booking, destination: value })}
                    >
                      <SelectTrigger className="h-12 border-white/10 bg-secondary/50 text-base">
                        <SelectValue placeholder={t.selectDestination} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="paris1889">{t.paris1889} - {t.paris1889Era}</SelectItem>
                        <SelectItem value="cretaceous">{t.cretaceous} - {t.cretaceousEra}</SelectItem>
                        <SelectItem value="florence1504">{t.florence1504} - {t.florence1504Era}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Temporal Coordinates */}
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider">
                      <Calendar className="h-4 w-4 text-primary" />
                      {t.temporalCoordinates}
                    </Label>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <Label className="text-sm text-muted-foreground">{t.year}</Label>
                        <Input
                          value={booking.year}
                          onChange={(e) => setBooking({ ...booking, year: e.target.value })}
                          placeholder="1889"
                          className="h-12 border-white/10 bg-secondary/50 font-mono text-base"
                        />
                      </div>
                      <div>
                        <Label className="text-sm text-muted-foreground">{t.month}</Label>
                        <Input
                          value={booking.month}
                          onChange={(e) => setBooking({ ...booking, month: e.target.value })}
                          placeholder="06"
                          maxLength={2}
                          className="h-12 border-white/10 bg-secondary/50 font-mono text-base"
                        />
                      </div>
                      <div>
                        <Label className="text-sm text-muted-foreground">{t.day}</Label>
                        <Input
                          value={booking.day}
                          onChange={(e) => setBooking({ ...booking, day: e.target.value })}
                          placeholder="15"
                          maxLength={2}
                          className="h-12 border-white/10 bg-secondary/50 font-mono text-base"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Traveler Details */}
                  <div className="space-y-4">
                    <Label className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider">
                      <User className="h-4 w-4 text-primary" />
                      {t.travelerDetails}
                    </Label>
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <Label className="text-sm text-muted-foreground">{t.travelerName}</Label>
                        <Input
                          value={booking.name}
                          onChange={(e) => setBooking({ ...booking, name: e.target.value })}
                          placeholder="John Doe"
                          className="h-12 border-white/10 bg-secondary/50 text-base"
                        />
                      </div>
                      <div>
                        <Label className="text-sm text-muted-foreground">{t.numberOfTravelers}</Label>
                        <Select
                          value={booking.travelers.toString()}
                          onValueChange={(value) => setBooking({ ...booking, travelers: parseInt(value) })}
                        >
                          <SelectTrigger className="h-12 border-white/10 bg-secondary/50 text-base">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {[1, 2, 3, 4, 5].map((n) => (
                              <SelectItem key={n} value={n.toString()}>{n}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  {/* Insurance */}
                  <div className="flex items-center gap-4 rounded-xl border border-accent/30 bg-accent/10 p-5">
                    <Checkbox
                      id="insurance"
                      checked={booking.insurance}
                      onCheckedChange={(checked) => setBooking({ ...booking, insurance: !!checked })}
                      className="h-5 w-5 border-accent data-[state=checked]:bg-accent"
                    />
                    <div className="flex-1">
                      <Label htmlFor="insurance" className="flex items-center gap-2 text-base font-medium cursor-pointer">
                        <Shield className="h-5 w-5 text-accent" />
                        {t.temporalInsurance}
                      </Label>
                      <p className="mt-1 text-sm text-muted-foreground">{t.paradoxAssurance} (+2,500 Credits)</p>
                    </div>
                  </div>

                  {/* Seat Class */}
                  <div className="space-y-3">
                    <Label className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider">
                      <Plane className="h-4 w-4 text-primary" />
                      {t.seatClass}
                    </Label>
                    <div className="grid gap-4 sm:grid-cols-3">
                      {(["observer", "merchant", "timelord"] as SeatClass[]).map((cls) => (
                        <button
                          key={cls}
                          onClick={() => setBooking({ ...booking, seatClass: cls })}
                          className={`rounded-xl border p-5 text-left transition-all ${
                            booking.seatClass === cls
                              ? "border-primary bg-primary/10 ring-2 ring-primary/30"
                              : "border-white/10 bg-secondary/30 hover:border-white/20"
                          }`}
                        >
                          <p className="text-base font-semibold text-foreground">
                            {cls === "observer" ? t.invisibleObserver : cls === "merchant" ? t.localMerchant : t.timeLord}
                          </p>
                          <p className="mt-1 text-sm text-muted-foreground">
                            {cls === "observer" ? t.ecoClass : cls === "merchant" ? t.businessClass : t.firstClass}
                          </p>
                          <p className="mt-3 font-mono text-lg font-bold text-primary">
                            x{classPriceMultiplier[cls]}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Launch Button */}
                  <Button
                    onClick={handleLaunch}
                    disabled={!booking.destination || !booking.name}
                    className="mt-4 h-14 w-full bg-gradient-to-r from-primary to-primary/80 font-mono text-lg text-primary-foreground pulse-glow"
                  >
                    <Rocket className="mr-2 h-6 w-6" />
                    {t.launchSequence}
                  </Button>
                </div>

                {/* Live Receipt / Boarding Pass */}
                <div className="lg:col-span-2">
                  <Card className="sticky top-4 overflow-hidden rounded-2xl border-white/10 bg-card/50 backdrop-blur-sm">
                    {/* Header */}
                    <div className="border-b border-dashed border-white/20 bg-gradient-to-r from-primary/20 to-accent/20 p-6">
                      <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                        {t.boardingPass}
                      </p>
                      <p className="mt-1 text-3xl font-bold gradient-text">
                        {booking.destination ? getDestinationLabel(booking.destination) : "---"}
                      </p>
                    </div>

                    <CardContent className="space-y-5 p-6">
                      {/* Passenger Info */}
                      <div className="grid grid-cols-2 gap-5">
                        <div>
                          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                            {t.passengerName}
                          </p>
                          <p className="mt-1 text-lg font-semibold text-foreground truncate">
                            {booking.name || "---"}
                          </p>
                        </div>
                        <div>
                          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                            {t.numberOfTravelers}
                          </p>
                          <p className="mt-1 text-lg font-semibold text-foreground">{booking.travelers}</p>
                        </div>
                      </div>

                      {/* Destination & Date */}
                      <div className="grid grid-cols-2 gap-5">
                        <div>
                          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                            {t.destination}
                          </p>
                          <p className="mt-1 text-lg font-semibold text-foreground">
                            {booking.destination ? getDestinationLabel(booking.destination) : "---"}
                          </p>
                        </div>
                        <div>
                          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                            {t.departureDate}
                          </p>
                          <p className="mt-1 font-mono text-lg font-semibold text-foreground">
                            {formatDate()}
                          </p>
                        </div>
                      </div>

                      {/* Class & Insurance */}
                      <div className="grid grid-cols-2 gap-5">
                        <div>
                          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                            {t.travelClass}
                          </p>
                          <p className="mt-1 text-lg font-semibold text-foreground">
                            {getClassLabel(booking.seatClass).split(" (")[0]}
                          </p>
                        </div>
                        <div>
                          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                            {t.insuranceStatus}
                          </p>
                          <p className={`mt-1 text-lg font-semibold ${booking.insurance ? "text-green-400" : "text-muted-foreground"}`}>
                            {booking.insurance ? t.insured : t.notInsured}
                          </p>
                        </div>
                      </div>

                      {/* Divider */}
                      <div className="border-t border-dashed border-white/20 pt-5">
                        <div className="flex items-center justify-between">
                          <p className="font-mono text-sm uppercase tracking-wider text-muted-foreground">
                            {t.totalPrice}
                          </p>
                          <p className="text-3xl font-bold text-accent">
                            {calculatePrice().toLocaleString()}
                            <span className="ml-2 text-base font-normal text-muted-foreground">Credits</span>
                          </p>
                        </div>
                      </div>

                      {/* Barcode Effect */}
                      <div className="flex items-center justify-center gap-[2px] pt-2 opacity-30">
                        {Array.from({ length: 50 }).map((_, i) => (
                          <div
                            key={i}
                            className="h-10 bg-foreground"
                            style={{ width: Math.random() > 0.5 ? "2px" : "1px" }}
                          />
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </DialogContent>
      </Dialog>
    </>
  )
}

// Export a hook to open the booking module from other components
export function useBookingTrigger() {
  const [isOpen, setIsOpen] = useState(false)
  return { isOpen, openBooking: () => setIsOpen(true), closeBooking: () => setIsOpen(false) }
}
