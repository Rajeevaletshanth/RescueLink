"use client"

import { Card } from "@/components/ui/card"
import { AlertTriangle, Droplets, AlertCircle, TrendingUp } from "lucide-react"

interface RealTimeStatusProps {
  language: "en" | "si" | "ta"
  lowBandwidth?: boolean
}

export function RealTimeStatus({ language, lowBandwidth = false }: RealTimeStatusProps) {
  const status = [
    {
      label: {
        en: "Current Flood Level",
        si: "වර්තමාන ගිණි මට්ටම",
        ta: "தற்போதைய வெள்ள நிலை",
      },
      value: "4.2m",
      icon: Droplets,
      trend: "rising",
      detail: {
        en: "Rising 5cm/hour",
        si: "පැයට සෙ.මී. 5 ඉහළ යමින්",
        ta: "5 செ.மீ/மணி உயரும்",
      },
    },
    {
      label: {
        en: "Risk Level",
        si: "අවදානම් මට්ටම",
        ta: "ஆபத்து நிலை",
      },
      value: "HIGH",
      icon: AlertTriangle,
      color: "text-orange-600",
      detail: {
        en: "Stay alert, follow evacuation orders",
        si: "අවදාන වනු ඉඩ, ඉවුරුම් නිෙර්දේශ අනුගමනය කරන්න",
        ta: "விழிப்புடன் இருங்கள்",
      },
    },
    {
      label: {
        en: "Active Road Closures",
        si: "සක්‍රිය මාර්ගයෙන් වසා තිබේ",
        ta: "செயல்பாட்டு சாலை மூடல்",
      },
      value: "7",
      icon: AlertCircle,
      detail: {
        en: "Main Highway, Northern Route, East Bridge",
        si: "ප්‍රධාන මහපතුවල, උතුරු මාර්ගය, නැගෙනහිර පාලම",
        ta: "பிரதான நெடுஞ்சாலை",
      },
    },
  ]

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">
        {language === "en" && "Real-Time Status"}
        {language === "si" && "සැබෑ-වේලා තත්ත්වය"}
        {language === "ta" && "நேரடி நிலை"}
      </h2>
      <div className="space-y-3">
        {status.map((item, idx) => {
          const Icon = item.icon
          return (
            <Card key={idx} className="p-4 border-l-4 border-l-primary">
              <div className="flex items-start justify-between gap-4">
                <div className="flex gap-3 flex-1">
                  <Icon className={`h-5 w-5 flex-shrink-0 mt-1 ${item.color || "text-primary"}`} />
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">{item.label[language]}</p>
                    <p className="text-2xl font-bold mt-1">{item.value}</p>
                    <p className="text-xs text-muted-foreground mt-2">{item.detail[language]}</p>
                  </div>
                </div>
                {item.trend === "rising" && <TrendingUp className="h-5 w-5 text-destructive flex-shrink-0 mt-1" />}
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
