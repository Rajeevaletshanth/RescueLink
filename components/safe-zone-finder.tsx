"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Users, Stethoscope } from "lucide-react"

interface Location {
  latitude: number
  longitude: number
}

interface SafeZone {
  id: string
  name: string
  type: "shelter" | "medical" | "relief"
  latitude: number
  longitude: number
  address: string
  capacity: number
  currentOccupancy: number
  distance: number
  contact: string
}

interface SafeZoneFinderProps {
  language: "en" | "si" | "ta"
  userLocation?: { lat: number; lng: number } | null
  lowBandwidth?: boolean
}

export function SafeZoneFinder({ language, userLocation, lowBandwidth = false }: SafeZoneFinderProps) {
  const [safeZones, setSafeZones] = useState<SafeZone[]>([])
  const [activeFilter, setActiveFilter] = useState<"all" | "shelter" | "medical" | "relief">("all")

  const mockSafeZones: SafeZone[] = [
    {
      id: "1",
      name: "Central Community Center",
      type: "shelter",
      latitude: 6.9271,
      longitude: 80.7789,
      address: "Main Street, Central District",
      capacity: 500,
      currentOccupancy: 342,
      distance: 0.8,
      contact: "011-222-3333",
    },
    {
      id: "2",
      name: "St. Joseph Hospital",
      type: "medical",
      latitude: 6.93,
      longitude: 80.78,
      address: "Hospital Road, Medical District",
      capacity: 100,
      currentOccupancy: 87,
      distance: 1.2,
      contact: "011-444-5555",
    },
    {
      id: "3",
      name: "Riverside Relief Camp",
      type: "relief",
      latitude: 6.925,
      longitude: 80.785,
      address: "Riverside Avenue, North Zone",
      capacity: 1000,
      currentOccupancy: 623,
      distance: 1.5,
      contact: "011-666-7777",
    },
    {
      id: "4",
      name: "Government Sports Complex",
      type: "shelter",
      latitude: 6.92,
      longitude: 80.77,
      address: "Sports Quarter, South District",
      capacity: 800,
      currentOccupancy: 456,
      distance: 2.1,
      contact: "011-888-9999",
    },
  ]

  useEffect(() => {
    // If user location is provided from parent, load zones immediately
    if (userLocation) {
      setSafeZones(mockSafeZones)
    }
  }, [userLocation])

  const getZoneIcon = (type: string) => {
    switch (type) {
      case "medical":
        return <Stethoscope className="h-5 w-5" />
      case "relief":
        return <Users className="h-5 w-5" />
      default:
        return <MapPin className="h-5 w-5" />
    }
  }

  const getZoneLabel = (type: string) => {
    if (language === "en") {
      return type === "medical" ? "Medical Center" : type === "relief" ? "Relief Camp" : "Shelter"
    } else if (language === "si") {
      return type === "medical" ? "වෛද්‍ය කේන්ද්‍ර" : type === "relief" ? "සහාය කඳවුර" : "ආරක්ෂණ"
    } else {
      return type === "medical" ? "மருத்துவ மையம்" : type === "relief" ? "நிவாரண शिविर" : "பாதுகாப்பு"
    }
  }

  const filteredZones = activeFilter === "all" ? safeZones : safeZones.filter((z) => z.type === activeFilter)

  const typeLabels = {
    all: language === "en" ? "All" : language === "si" ? "සියලු" : "அனைத்து",
    shelter: language === "en" ? "Shelters" : language === "si" ? "ආරක්ෂණ" : "பாதுகாப்பு",
    medical: language === "en" ? "Medical" : language === "si" ? "වෛද්‍ය" : "மருத்துவ",
    relief: language === "en" ? "Relief" : language === "si" ? "සහාය" : "நிவாரண",
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">
          {language === "en" && "Find Safe Zones Near You"}
          {language === "si" && "ඔබ ගේ අසල පිහිටි ආරක්ෂිත අඩවි සොයන්න"}
          {language === "ta" && "உங்களுக்கு அண்மையிலுள்ள பாதுகாப்பான மண்டலங்களைக் கண்டறியவும்"}
        </h2>
        <p className="text-muted-foreground">
          {language === "en" && "Real-time information on shelters, medical camps, and relief centers"}
          {language === "si" && "වර්තමාන අවස්තරයේ ඉතා නිවිඩ, වෛද්‍ය කඳවුර සහ සහාය කේන්ද්‍ර සිදු කරනු ලබයි"}
          {language === "ta" && "பாதுகாப்பு, மருத்துவ நிலையங்கள் மற்றும் நிவாரண மையங்களில் சரியான நேர தகவல்"}
        </p>
      </div>

      {safeZones.length > 0 && (
        <>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {(["all", "shelter", "medical", "relief"] as const).map((filter) => (
              <Button
                key={filter}
                variant={activeFilter === filter ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveFilter(filter)}
                className="flex-shrink-0"
              >
                {typeLabels[filter]}
              </Button>
            ))}
          </div>

          <div className="space-y-3">
            {filteredZones.map((zone) => (
              <Card key={zone.id} className="p-4 hover:border-primary transition-colors">
                <div className="flex gap-4">
                  <div className="p-3 rounded-lg bg-primary/10 text-primary h-fit">{getZoneIcon(zone.type)}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="font-semibold text-balance">{zone.name}</h3>
                      <span className="text-sm font-bold text-primary flex-shrink-0">{zone.distance}km</span>
                    </div>
                    <p className="text-xs text-muted-foreground mb-2">{getZoneLabel(zone.type)}</p>
                    <p className="text-xs text-muted-foreground mb-2">{zone.address}</p>
                    <div className="flex items-center justify-between">
                      <div className="text-xs">
                        <p className="text-muted-foreground">
                          {language === "en" ? "Occupancy" : language === "si" ? "වසතුරු" : "கொள்ளளவு"}:{" "}
                          {zone.currentOccupancy}/{zone.capacity}
                        </p>
                        <div className="w-32 h-2 bg-muted rounded-full mt-1 overflow-hidden">
                          <div
                            className="h-full bg-primary transition-all"
                            style={{ width: `${(zone.currentOccupancy / zone.capacity) * 100}%` }}
                          />
                        </div>
                      </div>
                      <Button size="sm" variant="outline">
                        {language === "en" ? "Call" : language === "si" ? "හඳුන්වා දෙන්න" : "அழைப்பு"}
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </>
      )}

      {safeZones.length === 0 && userLocation && (
        <Card className="p-8 text-center">
          <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-3 opacity-50" />
          <p className="text-muted-foreground">
            {language === "en"
              ? "Loading nearby safe zones..."
              : language === "si"
                ? "අසල පිහිටි ආරක්ෂිත අඩවි පූරණය කරමින්..."
                : "பாதுகாப்பான மண்டலங்களை லோடிஂக்..."}
          </p>
        </Card>
      )}
    </div>
  )
}
