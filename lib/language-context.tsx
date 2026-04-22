"use client"

import { createContext, useContext, useState, ReactNode } from "react"

type Language = "fr" | "en"

interface Translations {
  // Header
  destinations: string
  agency: string
  booking: string
  systemStatus: string
  bookNow: string
  
  // Hero
  tagline: string
  heroTitle: string
  heroSubtitle: string
  initializeSequence: string
  temporalEras: string
  paradoxSafety: string
  timelineSupport: string
  
  // Destinations
  destinationGallery: string
  chooseYourEra: string
  destinationsDescription: string
  exploreEra: string
  anachronismRisk: string
  survivalTips: string
  keyEvents: string
  bookThisJourney: string
  dangerLevelLow: string
  dangerLevelMedium: string
  dangerLevelHigh: string
  
  // Destination Titles and Descriptions
  paris1889: string
  paris1889Era: string
  paris1889Style: string
  cretaceous: string
  cretaceousEra: string
  cretaceousStyle: string
  florence1504: string
  florence1504Era: string
  florence1504Style: string
  
  // Identity Generator
  identityGenerator: string
  travelerIdentity: string
  identityDescription: string
  generateIdentity: string
  generating: string
  temporalIdCard: string
  fullName: string
  suggestedEra: string
  placeOfOrigin: string
  coverOccupation: string
  identityNotice: string
  
  // Chatbot
  chronosGreeting: string
  processingQuery: string
  quickCommands: string
  enterCommand: string
  
  // Booking
  chronosBooking: string
  bookingTitle: string
  bookingDescription: string
  selectDestination: string
  temporalCoordinates: string
  year: string
  month: string
  day: string
  travelerDetails: string
  travelerName: string
  numberOfTravelers: string
  temporalInsurance: string
  paradoxAssurance: string
  seatClass: string
  invisibleObserver: string
  localMerchant: string
  timeLord: string
  ecoClass: string
  businessClass: string
  firstClass: string
  launchSequence: string
  boardingPass: string
  passengerName: string
  destination: string
  departureDate: string
  travelClass: string
  insuranceStatus: string
  insured: string
  notInsured: string
  totalPrice: string
  travelConfirmed: string
  confirmationMessage: string
  closeBooking: string
  preparingVortex: string
  
  // Footer
  allDestinations: string
  aboutUs: string
  safetyProtocols: string
  careers: string
  press: string
  temporalLiabilityWaiver: string
  paradoxPreventionPolicy: string
  privacyInTime: string
  termsOfTravel: string
  allSystemsOperational: string
  copyright: string
  certifications: string
}

const translations: Record<Language, Translations> = {
  fr: {
    // Header
    destinations: "Destinations",
    agency: "Agence",
    booking: "Réserver",
    systemStatus: "Statut Système : En ligne",
    bookNow: "Réserver",
    
    // Hero
    tagline: "TECHNOLOGIE DE DEPLACEMENT TEMPOREL",
    heroTitle: "TimeTravel Agency",
    heroSubtitle: "Le passé n'est plus une destination, c'est votre prochain voyage.",
    initializeSequence: "Initialiser la Séquence",
    temporalEras: "Ères Temporelles",
    paradoxSafety: "Sécurité Paradoxe",
    timelineSupport: "Support Timeline",
    
    // Destinations
    destinationGallery: "GALERIE DES DESTINATIONS",
    chooseYourEra: "Choisissez Votre Ère",
    destinationsDescription: "Chaque destination a été méticuleusement préparée pour votre voyage temporel.",
    exploreEra: "Explorer l'Ère",
    anachronismRisk: "Risque d'Anachronisme",
    survivalTips: "Conseils de Survie",
    keyEvents: "Événements Historiques Clés",
    bookThisJourney: "Réserver ce Voyage",
    dangerLevelLow: "Faible",
    dangerLevelMedium: "Moyen",
    dangerLevelHigh: "Élevé",
    
    // Destination Titles
    paris1889: "Paris 1889",
    paris1889Era: "Révolution Industrielle",
    paris1889Style: "Steampunk / Industriel",
    cretaceous: "Ère Crétacé",
    cretaceousEra: "Préhistorique",
    cretaceousStyle: "Jungle / Sauvage",
    florence1504: "Florence 1504",
    florence1504Era: "Renaissance",
    florence1504Style: "Art / Renaissance",
    
    // Identity Generator
    identityGenerator: "GÉNÉRATEUR D'IDENTITÉ",
    travelerIdentity: "Générateur d'Identité",
    identityDescription: "Chaque voyage temporel nécessite une couverture. Générez votre alias historique pour vous fondre dans l'ère choisie.",
    generateIdentity: "Générer une Identité",
    generating: "Génération...",
    temporalIdCard: "Carte d'Identité Temporelle",
    fullName: "Nom Complet",
    suggestedEra: "Ère Suggérée",
    placeOfOrigin: "Lieu d'Origine",
    coverOccupation: "Profession de Couverture",
    identityNotice: "AVIS : Cette identité est valide pour un voyage mono-ère uniquement. Mémorisez tous les détails avant le déplacement temporel.",
    
    // Chatbot
    chronosGreeting: "Bienvenue voyageur. Je suis Chronos. Prêt à braver les siècles ?",
    processingQuery: "TRAITEMENT DE LA REQUÊTE... Je peux vous aider avec les informations sur les destinations, les protocoles de sécurité, les réservations et les directives de prévention des paradoxes.",
    quickCommands: "Commandes Rapides :",
    enterCommand: "Entrez une commande...",
    
    // Booking
    chronosBooking: "RÉSERVATION CHRONOS",
    bookingTitle: "Module de Réservation Temporelle",
    bookingDescription: "Configurez votre voyage dans le temps avec notre système de réservation avancé.",
    selectDestination: "Sélectionner une Destination",
    temporalCoordinates: "Coordonnées Temporelles",
    year: "Année",
    month: "Mois",
    day: "Jour",
    travelerDetails: "Détails du Voyageur",
    travelerName: "Nom du Voyageur",
    numberOfTravelers: "Nombre de Voyageurs",
    temporalInsurance: "Assurance Temporelle",
    paradoxAssurance: "Assurance Paradoxe Incluse",
    seatClass: "Classe de Voyage",
    invisibleObserver: "Observateur Invisible",
    localMerchant: "Marchand Local",
    timeLord: "Seigneur du Temps",
    ecoClass: "Économique",
    businessClass: "Affaires",
    firstClass: "Première Classe",
    launchSequence: "Lancer la Séquence",
    boardingPass: "Carte d'Embarquement",
    passengerName: "Nom du Passager",
    destination: "Destination",
    departureDate: "Date de Départ",
    travelClass: "Classe de Voyage",
    insuranceStatus: "Statut Assurance",
    insured: "Assuré",
    notInsured: "Non Assuré",
    totalPrice: "Prix Total",
    travelConfirmed: "Voyage Confirmé",
    confirmationMessage: "Votre voyage temporel a été réservé avec succès. Présentez-vous au terminal de départ 2 heures avant le déplacement.",
    closeBooking: "Fermer",
    preparingVortex: "Préparation du Vortex...",
    
    // Footer
    allDestinations: "Toutes les Destinations",
    aboutUs: "À Propos",
    safetyProtocols: "Protocoles de Sécurité",
    careers: "Carrières",
    press: "Presse",
    temporalLiabilityWaiver: "Décharge de Responsabilité Temporelle",
    paradoxPreventionPolicy: "Politique de Prévention des Paradoxes",
    privacyInTime: "Confidentialité Temporelle",
    termsOfTravel: "Conditions de Voyage",
    allSystemsOperational: "Tous les Systèmes Opérationnels",
    copyright: "TimeTravel Agency. Tous droits temporels réservés.",
    certifications: "Certifié Intégrité Temporelle | Conforme Prévention Paradoxe",
  },
  en: {
    // Header
    destinations: "Destinations",
    agency: "The Agency",
    booking: "Book Now",
    systemStatus: "System Status: Online",
    bookNow: "Book Now",
    
    // Hero
    tagline: "TEMPORAL DISPLACEMENT TECHNOLOGY",
    heroTitle: "TimeTravel Agency",
    heroSubtitle: "The past is no longer a destination, it's your next journey.",
    initializeSequence: "Initialize Sequence",
    temporalEras: "Temporal Eras",
    paradoxSafety: "Paradox Safety",
    timelineSupport: "Timeline Support",
    
    // Destinations
    destinationGallery: "DESTINATION GALLERY",
    chooseYourEra: "Choose Your Era",
    destinationsDescription: "Each destination has been meticulously researched and prepared for your temporal journey.",
    exploreEra: "Explore Era",
    anachronismRisk: "Anachronism Risk",
    survivalTips: "Survival Tips",
    keyEvents: "Key Historical Events",
    bookThisJourney: "Book This Journey",
    dangerLevelLow: "Low",
    dangerLevelMedium: "Medium",
    dangerLevelHigh: "High",
    
    // Destination Titles
    paris1889: "Paris 1889",
    paris1889Era: "Industrial Revolution",
    paris1889Style: "Steampunk / Industrial",
    cretaceous: "Cretaceous Era",
    cretaceousEra: "Prehistoric",
    cretaceousStyle: "Jungle / Wild",
    florence1504: "Florence 1504",
    florence1504Era: "Renaissance",
    florence1504Style: "Art / Renaissance",
    
    // Identity Generator
    identityGenerator: "IDENTITY GENERATOR",
    travelerIdentity: "Traveler Identity Generator",
    identityDescription: "Every temporal journey requires a cover identity. Generate your historical alias to blend seamlessly into your chosen era.",
    generateIdentity: "Generate Identity",
    generating: "Generating...",
    temporalIdCard: "Temporal Identity Card",
    fullName: "Full Name",
    suggestedEra: "Suggested Era",
    placeOfOrigin: "Place of Origin",
    coverOccupation: "Cover Occupation",
    identityNotice: "NOTICE: This identity is valid for single-era travel only. Memorize all details before temporal displacement.",
    
    // Chatbot
    chronosGreeting: "Welcome traveler. I am Chronos. Ready to brave the centuries?",
    processingQuery: "PROCESSING QUERY... I can assist with destination information, safety protocols, booking inquiries, and paradox prevention guidelines.",
    quickCommands: "Quick Commands:",
    enterCommand: "Enter command...",
    
    // Booking
    chronosBooking: "CHRONOS BOOKING",
    bookingTitle: "Temporal Booking Module",
    bookingDescription: "Configure your journey through time with our advanced booking system.",
    selectDestination: "Select Destination",
    temporalCoordinates: "Temporal Coordinates",
    year: "Year",
    month: "Month",
    day: "Day",
    travelerDetails: "Traveler Details",
    travelerName: "Traveler Name",
    numberOfTravelers: "Number of Travelers",
    temporalInsurance: "Temporal Insurance",
    paradoxAssurance: "Paradox Assurance Included",
    seatClass: "Seat Class",
    invisibleObserver: "Invisible Observer",
    localMerchant: "Local Merchant",
    timeLord: "Time Lord",
    ecoClass: "Economy",
    businessClass: "Business",
    firstClass: "First Class",
    launchSequence: "Launch Sequence",
    boardingPass: "Boarding Pass",
    passengerName: "Passenger Name",
    destination: "Destination",
    departureDate: "Departure Date",
    travelClass: "Travel Class",
    insuranceStatus: "Insurance Status",
    insured: "Insured",
    notInsured: "Not Insured",
    totalPrice: "Total Price",
    travelConfirmed: "Travel Confirmed",
    confirmationMessage: "Your temporal journey has been successfully booked. Please arrive at the departure terminal 2 hours before displacement.",
    closeBooking: "Close",
    preparingVortex: "Preparing Vortex...",
    
    // Footer
    allDestinations: "All Destinations",
    aboutUs: "About Us",
    safetyProtocols: "Safety Protocols",
    careers: "Careers",
    press: "Press",
    temporalLiabilityWaiver: "Temporal Liability Waiver",
    paradoxPreventionPolicy: "Paradox Prevention Policy",
    privacyInTime: "Privacy in Time",
    termsOfTravel: "Terms of Travel",
    allSystemsOperational: "All Systems Operational",
    copyright: "TimeTravel Agency. All temporal rights reserved.",
    certifications: "Timeline Integrity Certified | Paradox Prevention Compliant",
  },
}

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: Translations
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("fr")

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
