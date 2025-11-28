"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { SRI_LANKA_DISTRICTS } from "@/lib/constants"

interface DistrictSelectorModalProps {
  language: "en" | "si" | "ta"
  onSelect: (district: string) => void
}

export function DistrictSelectorModal({ language, onSelect }: DistrictSelectorModalProps) {
  const [selectedDistrict, setSelectedDistrict] = useState("")

  const handleSelect = () => {
    if (selectedDistrict) {
      onSelect(selectedDistrict)
    }
  }

  return (
    <Dialog open defaultOpen>
      <DialogContent className="max-w-md" onInteractOutside={(e) => e.preventDefault()}>
        <DialogHeader>
          <DialogTitle>
            {language === "en" && "Select Your District"}
            {language === "si" && "ඔබේ දිස්ත්‍රික්කය තෝරන්න"}
            {language === "ta" && "உங்கள் மாவட்டத்தைத் தேர்ந்தெடுக்கவும்"}
          </DialogTitle>
          <DialogDescription>
            {language === "en" && "We'll show you emergency requests and resources for your area"}
            {language === "si" && "ඔබේ ප්‍රදේශය සඳහා ඉවුරුම් ඉල්ලා සිටින්න සහ සම්පත් පෙන්වන්නෙමු"}
            {language === "ta" && "உங்கள் பகுதிக்கான அவசர கோரிக்கைகள் மற்றும் வளங்களைக் காட்டப்படும்"}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <Select value={selectedDistrict} onValueChange={setSelectedDistrict}>
            <SelectTrigger className="bg-background border-border">
              <SelectValue
                placeholder={
                  language === "en"
                    ? "Select a district..."
                    : language === "si"
                      ? "දිස්ත්‍රික්කය තෝරන්න..."
                      : "மாவட்டத்தைத் தேர்ந்தெடுக்கவும்..."
                }
              />
            </SelectTrigger>
            <SelectContent>
              {SRI_LANKA_DISTRICTS.map((district) => (
                <SelectItem key={district} value={district}>
                  {district}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button
            onClick={handleSelect}
            disabled={!selectedDistrict}
            className="w-full bg-primary hover:bg-primary/90 h-12"
          >
            {language === "en" && "Continue"}
            {language === "si" && "දිගටම"}
            {language === "ta" && "தொடரவும்"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
