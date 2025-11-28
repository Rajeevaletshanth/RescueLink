"use client"

import { useState, useEffect } from "react"
import { LanguageSelectionModal } from "@/components/language-selection-modal"
import { DistrictSelectorModal } from "@/components/district-selector-modal"
import { LocationPermissionModal } from "@/components/location-permission-modal"
import { Header } from "@/components/header"
import { EmergencyRequestForm } from "@/components/emergency-request-form"
import { RealTimeStatus } from "@/components/real-time-status"
import { SafeZoneFinder } from "@/components/safe-zone-finder"
import { ContactChannels } from "@/components/contact-channels"
import { EmergencyTicker } from "@/components/emergency-ticker"
import { VolunteerNetwork } from "@/components/volunteer-network"
import { EmergencyRequestsDashboard } from "@/components/emergency-requests-dashboard"
import { ReliefCampsList } from "@/components/relief-camps-list"
import type { District } from "@/lib/constants"

export default function Home() {
  const [language, setLanguage] = useState<"en" | "si" | "ta" | null>(null)
  const [district, setDistrict] = useState<District | null>(null)
  const [isDark, setIsDark] = useState(false)
  const [lowBandwidth, setLowBandwidth] = useState(false) // Set lowBandwidth to false by default (light mode enabled)
  const [locationRequested, setLocationRequested] = useState(false)
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null)

  useEffect(() => {
    const prefersDark = window.matchMedia("(prefers-color-scheme: light)").matches
    setIsDark(prefersDark)
    if (prefersDark) {
      document.documentElement.classList.add("light")
    }

    const savedLang = localStorage.getItem("language")
    if (savedLang) {
      setLanguage(savedLang as "en" | "si" | "ta")
    }

    const savedDistrict = localStorage.getItem("district")
    if (savedDistrict) {
      setDistrict(savedDistrict as District)
    }

    const savedLocationRequested = localStorage.getItem("locationRequested")
    if (savedLocationRequested) {
      setLocationRequested(true)
    }

    const savedLocation = localStorage.getItem("userLocation")
    if (savedLocation) {
      setUserLocation(JSON.parse(savedLocation))
    }
  }, [])

  const handleLanguageSelect = (lang: "en" | "si" | "ta") => {
    setLanguage(lang)
    localStorage.setItem("language", lang)
  }

  const handleDistrictSelect = (selectedDistrict: District) => {
    setDistrict(selectedDistrict)
    localStorage.setItem("district", selectedDistrict)
  }

  const handleLocationPermission = () => {
    setLocationRequested(true)
    localStorage.setItem("locationRequested", "true")

    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          })
          localStorage.setItem(
            "userLocation",
            JSON.stringify({
              lat: position.coords.latitude,
              lng: position.coords.longitude,
            }),
          )
        },
        (error) => {
          console.log("[v0] Location permission denied:", error)
        },
      )
    }
  }

  const toggleTheme = () => {
    const newIsDark = !isDark
    setIsDark(newIsDark)
    if (newIsDark) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }

  // Show language selection if not selected
  if (!language) {
    return <LanguageSelectionModal onSelect={handleLanguageSelect} />
  }

  // Show district selection if not selected
  if (!district) {
    return <DistrictSelectorModal language={language} onSelect={handleDistrictSelect} />
  }

  // Show location permission if not requested
  if (!locationRequested) {
    return (
      <LocationPermissionModal
        language={language}
        onAllow={handleLocationPermission}
        onDeny={() => setLocationRequested(true)}
      />
    )
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <Header language={language} isDark={isDark} onThemeToggle={toggleTheme} onLanguageChange={handleLanguageSelect} />

      <div className="bg-muted/50 border-b border-border px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="text-sm font-medium text-foreground">
            {language === "en" && "Current District: "}
            {language === "si" && "වත්මන් දිස්ත්‍රික්කය: "}
            {language === "ta" && "தற்போதைய மாவட்டம்: "}
            <span className="font-bold text-primary">{district}</span>
          </div>
          <button
            onClick={() => {
              localStorage.removeItem("district")
              setDistrict(null)
            }}
            className="text-sm px-3 py-1.5 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            {language === "en" && "Change District"}
            {language === "si" && "දිස්ත්‍රික්කය පරිවර්තනය කරන්න"}
            {language === "ta" && "மாவட்டத்தை மாற்றவும்"}
          </button>
        </div>
      </div>

      {/* Emergency Ticker */}
      <EmergencyTicker language={language} lowBandwidth={lowBandwidth} />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        {/* Emergency Request Form - Primary Action */}
        <section>
          <EmergencyRequestForm language={language} userLocation={userLocation} district={district} />
        </section>

        {/* Dashboard Grid - Requests, Relief Camps, Volunteers */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <EmergencyRequestsDashboard language={language} district={district} />
            <ReliefCampsList language={language} district={district} />
          </div>
          <div className="space-y-6">
            <VolunteerNetwork language={language} district={district} />
            <div className="space-y-6">
              <RealTimeStatus language={language} lowBandwidth={lowBandwidth} />
              <SafeZoneFinder language={language} userLocation={userLocation} lowBandwidth={lowBandwidth} />
            </div>
          </div>
        </div>

        {/* Contact Channels */}
        <ContactChannels language={language} lowBandwidth={lowBandwidth} />
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-muted py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center text-sm text-muted-foreground">
            <p>
              {language === "en" && "© 2025 RescueLink - Disaster Management Solutions"}
              {language === "si" && "© 2025 RescueLink - ආපදා කළමනාකරණ විසඳුම්"}
              {language === "ta" && "© 2025 RescueLink - பேரிடர் நிர்வக ஸமாதான"}
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
