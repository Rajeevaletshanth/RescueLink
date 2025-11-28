"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Zap, AlertCircle } from "lucide-react"

interface LowBandwidthModeProps {
  language: "en" | "si" | "ta"
  onToggle: (enabled: boolean) => void
}

export function LowBandwidthMode({ language, onToggle }: LowBandwidthModeProps) {
  const [isEnabled, setIsEnabled] = useState(false)

  const handleToggle = () => {
    const newState = !isEnabled
    setIsEnabled(newState)
    onToggle(newState)
    // Save to localStorage for persistence
    localStorage.setItem("lowBandwidthMode", JSON.stringify(newState))
  }

  const features = {
    enabled: [
      {
        label: language === "en" ? "Images disabled" : language === "si" ? "ඡායා අක්ෂම කරන ලද" : "படங்கள் முடக்கப்பட்டுள்ளன",
        icon: "📊",
      },
      {
        label: language === "en" ? "Text-only mode" : language === "si" ? "පාඨ-පමණක් ප්‍රකාරය" : "உரை மাত்র பயன்முறை",
        icon: "📝",
      },
      {
        label:
          language === "en"
            ? "Auto-refresh disabled"
            : language === "si"
              ? "স්වයංක්‍රිය-නැවුම් අක්ෂම කරන ලද"
              : "தானியங்கி-புதுப்பிப்பு முடக்கப்பட்டுள்ளது",
        icon: "⏸️",
      },
      {
        label: language === "en" ? "Faster loading" : language === "si" ? "වේගවත් පූරණය" : "வேகமான ஏற்றம்",
        icon: "⚡",
      },
    ],
  }

  return (
    <div className="space-y-4">
      <Card className="p-4 border-border">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <Zap className={`h-5 w-5 ${isEnabled ? "text-primary" : "text-muted-foreground"}`} />
            <div>
              <h3 className="font-semibold text-sm">
                {language === "en"
                  ? "Low-Bandwidth Mode"
                  : language === "si"
                    ? "අඩු-පටි ප්‍රකාරය"
                    : "குறைந்த-அலைவரிசை பயன்முறை"}
              </h3>
              <p className="text-xs text-muted-foreground">
                {language === "en"
                  ? "Optimized for slow or disrupted internet"
                  : language === "si"
                    ? "සෙමින් හෝ බිඩිති අන්තර්ජාලය සඳහා ප්‍රශස්ත"
                    : "மெதுவான அல்லது சீர்குலைந்த இணையதற்காக மேம்படுத்தப்பட்டுள்ளது"}
              </p>
            </div>
          </div>
          <Button size="sm" variant={isEnabled ? "default" : "outline"} onClick={handleToggle}>
            {isEnabled
              ? language === "en"
                ? "On"
                : language === "si"
                  ? "තුඩු"
                  : "இயக்கம்"
              : language === "en"
                ? "Off"
                : language === "si"
                  ? "ඉවතලා"
                  : "முடக்கு"}
          </Button>
        </div>

        {isEnabled && (
          <div className="space-y-2 pt-3 border-t border-border">
            {features.enabled.map((feature, idx) => (
              <div key={idx} className="flex items-center gap-2 text-xs">
                <span>{feature.icon}</span>
                <span className="text-muted-foreground">{feature.label}</span>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Card className="p-4 bg-primary/5 border-primary/50">
        <div className="flex gap-2">
          <AlertCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
          <p className="text-sm text-primary">
            {language === "en"
              ? "This mode reduces data usage by up to 80% - critical when internet is disrupted."
              : language === "si"
                ? "මෙම ප්‍රකාරය ඩেටා භාවිතය 80% දක්වා අඩු කරයි - අන්තර්ජාලය බිඩිති වූ විට ඉතා සුවිශේෂී."
                : "இந்த பயன்முறை ডেটா பயன்பாட்டை 80% வரை குறைக்கிறது - இணையம் சீர்குலைந்த போது গুরুত்தியமாக உள்ளது."}
          </p>
        </div>
      </Card>
    </div>
  )
}
