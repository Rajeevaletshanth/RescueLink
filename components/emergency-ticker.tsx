"use client"

import { useEffect, useState } from "react"
import { AlertTriangle, Zap } from "lucide-react"

interface Alert {
  id: string
  message: {
    en: string
    si: string
    ta: string
  }
  severity: "critical" | "high" | "medium"
  time: string
}

interface EmergencyTickerProps {
  language: "en" | "si" | "ta"
  lowBandwidth?: boolean
}

export function EmergencyTicker({ language, lowBandwidth = false }: EmergencyTickerProps) {
  const [currentAlertIndex, setCurrentAlertIndex] = useState(0)
  const [alerts] = useState<Alert[]>([
    {
      id: "1",
      message: {
        en: "🚨 CRITICAL: Flood levels rising in Northern District - evacuate immediately",
        si: "🚨 සමාලෝචනීය: උතුරු දිස්ත්‍රික්කයේ ගිණි මට්ටම ඉහළ යමින් පවතී",
        ta: "🚨 விமர්శனீய: வட மாவட்டத்தில் வெள்ளம் அதிகரிக்கிறது",
      },
      severity: "critical",
      time: "2 mins ago",
    },
    {
      id: "2",
      message: {
        en: "⚠️ ALERT: Road closure on Main Highway - use alternate routes",
        si: "⚠️ သတိေပးခြင်း: ප්‍රධාන මහපතුවල වසා ඇත - විකල්ප මාර්ගයන් භාවිතා කරන්න",
        ta: "⚠️ எச்சரிக்கை: பிரதான நெடுஞ்சாலை மூடப்பட்டுள்ளது",
      },
      severity: "high",
      time: "5 mins ago",
    },
    {
      id: "3",
      message: {
        en: "✅ UPDATE: Central Hospital accepting emergency cases - full capacity",
        si: "✅ යාවත්කාල කරන්න: කේන්ද්‍ර රෝහල ඉවුරුම් නඩුවලට ඉඩ දෙමින් පවතී",
        ta: "✅ புதுப்பிப்பு: மத்திய மருத்துவமனை அவசர வழக்குகளை ஏற்றுக்கொள்கிறது",
      },
      severity: "medium",
      time: "8 mins ago",
    },
  ])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentAlertIndex((prev) => (prev + 1) % alerts.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [alerts.length])

  const currentAlert = alerts[currentAlertIndex]
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-destructive/90 text-destructive-foreground"
      case "high":
        return "bg-orange-600 text-white"
      default:
        return "bg-primary text-primary-foreground"
    }
  }

  return (
    <div className={`${getSeverityColor(currentAlert.severity)} py-3 px-4 border-b border-border/20`}>
      <div className="max-w-7xl mx-auto flex items-center gap-3">
        {currentAlert.severity === "critical" ? (
          <Zap className="h-5 w-5 flex-shrink-0 animate-pulse" />
        ) : (
          <AlertTriangle className="h-5 w-5 flex-shrink-0" />
        )}

        <div className="flex-1 overflow-hidden">
          <p className="text-sm md:text-base font-semibold truncate">
            {currentAlert.message[language]} • {currentAlert.time}
          </p>
        </div>
        <div className="flex gap-1 flex-shrink-0">
          {alerts.map((_, idx) => (
            <div
              key={idx}
              className={`h-2 w-2 rounded-full transition-opacity ${
                idx === currentAlertIndex ? "bg-white opacity-100" : "bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
