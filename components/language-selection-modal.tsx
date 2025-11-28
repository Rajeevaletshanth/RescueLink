"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Image from "next/image"

interface LanguageSelectionModalProps {
  onSelect: (language: "en" | "si" | "ta") => void
}

export function LanguageSelectionModal({ onSelect }: LanguageSelectionModalProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-secondary/10 flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8 space-y-8 shadow-lg">
        {/* Logo */}
        <div className="text-center space-y-3">
          <div className="relative w-16 h-16 mx-auto">
            <Image src="/rescuelink-logo.png" alt="RescueLink" fill className="object-contain" />
          </div>
          <h1 className="text-3xl font-bold text-primary">RescueLink</h1>
          <p className="text-sm text-muted-foreground">Disaster Management Solutions</p>
        </div>

        {/* Language Selection */}
        <div className="space-y-3">
          <h2 className="text-center font-semibold">Select Your Language</h2>
          <div className="grid gap-3">
            <Button
              onClick={() => onSelect("en")}
              className="h-12 text-base font-semibold bg-primary hover:bg-primary/90"
            >
              English 🇬🇧
            </Button>
            <Button
              onClick={() => onSelect("si")}
              className="h-12 text-base font-semibold bg-secondary hover:bg-secondary/90"
            >
              සිංහල 🇱🇰
            </Button>
            <Button
              onClick={() => onSelect("ta")}
              className="h-12 text-base font-semibold bg-accent hover:bg-accent/90"
            >
              தமிழ் 🇱🇰
            </Button>
          </div>
        </div>

        {/* Privacy Notice */}
        <p className="text-xs text-center text-muted-foreground">
          Your safety is our priority. Your location data is encrypted and never sold.
        </p>
      </Card>
    </div>
  )
}
