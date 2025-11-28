"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, AlertCircle } from "lucide-react"

interface LocationPermissionModalProps {
  language: "en" | "si" | "ta"
  onAllow: () => void
  onDeny: () => void
}

export function LocationPermissionModal({ language, onAllow, onDeny }: LocationPermissionModalProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-secondary/10 flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8 space-y-6 shadow-lg">
        {/* Icon */}
        <div className="flex justify-center">
          <div className="bg-primary/20 p-4 rounded-full">
            <MapPin className="h-8 w-8 text-primary" />
          </div>
        </div>

        {/* Title */}
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold">
            {language === "en" && "Share Your Location"}
            {language === "si" && "ඔබේ ස්ථානය බෙදා ගන්න"}
            {language === "ta" && "உங்கள் இருப்பிடத்தைப் பகிர்ந்து கொள்ளவும்"}
          </h2>
          <p className="text-muted-foreground">
            {language === "en" &&
              "We need your location to find nearest shelters, relief zones, and connect you with rescuers."}
            {language === "si" && "අසල පිහිටි ආරක්ෂිත අඩවි සොයා ගැනීමට අපට ඔබේ ස්ථානය අවශ්‍ය ය."}
            {language === "ta" && "நெருக்கமான பாதுகாப்பு மண்டலங்களைக் கண்டறிய உங்கள் இருப்பிடம் தேவை."}
          </p>
        </div>

        {/* Privacy Info */}
        <div className="bg-secondary/10 p-4 rounded-lg flex gap-3 text-sm">
          <AlertCircle className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold mb-1">
              {language === "en" && "Your Privacy"}
              {language === "si" && "ඔබේ රහස්‍යතාව"}
              {language === "ta" && "உங்கள் தனியுரிமை"}
            </p>
            <p className="text-xs text-muted-foreground">
              {language === "en" && "Your location is only used for this emergency session and is encrypted."}
              {language === "si" && "ඔබේ ස්ථානය කේතනය කර ඇති අතර එකම හිමිකරණ සැසිය සඳහා භාවිතා වේ."}
              {language === "ta" && "உங்கள் இருப்பிடம் குறியாക்கம் செய்யப்பட்டுள்ளது."}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <Button onClick={onAllow} className="w-full bg-primary hover:bg-primary/90 h-12 text-base">
            {language === "en" && "Allow Location Access"}
            {language === "si" && "ස්ථානය ප්‍රවේශාධිකාර ඉඩ දෙන්න"}
            {language === "ta" && "இருப்பிட அணுக அனुमति दें"}
          </Button>
          <Button onClick={onDeny} variant="outline" className="w-full h-12 text-base bg-transparent">
            {language === "en" && "Skip for Now"}
            {language === "si" && "දැන් මඟ හරින්න"}
            {language === "ta" && "இப்போது தவிர்க்கவும்"}
          </Button>
        </div>
      </Card>
    </div>
  )
}
