"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Phone, MessageSquare, MapPin, Heart } from "lucide-react"

interface ContactChannelsProps {
  language: "en" | "si" | "ta"
  lowBandwidth?: boolean
}

export function ContactChannels({ language, lowBandwidth = false }: ContactChannelsProps) {
  const contacts = [
    {
      name: {
        en: "Emergency Services",
        si: "ඉවුරුම් සේවා",
        ta: "அவசரசேவை",
      },
      phone: "119",
      icon: Phone,
      color: "bg-destructive/10 text-destructive",
    },
    {
      name: {
        en: "Disaster Management",
        si: "ආපදා කළමනාකරණ",
        ta: "பேரிடர் நிர్वहन",
      },
      phone: "011 234 5678",
      icon: MessageSquare,
      color: "bg-primary/10 text-primary",
    },
    {
      name: {
        en: "Medical Emergency",
        si: "වෛද්‍ය ඉවුරුම්",
        ta: "மருத்துவ அவசரம்",
      },
      phone: "1990",
      icon: Heart,
      color: "bg-orange-600/10 text-orange-600",
    },
    {
      name: {
        en: "Volunteer Hotline",
        si: "ස්වේච්ඡා සිතින්න",
        ta: "தன்னார்வ தொலைபேசி",
      },
      phone: "0777 123 456",
      icon: MapPin,
      color: "bg-teal-600/10 text-teal-600",
    },
  ]

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">
        {language === "en" && "Emergency Contacts"}
        {language === "si" && "ඉවුරුම් සම්බන්ධතා"}
        {language === "ta" && "அவசர தொடர்புகள்"}
      </h2>
      <div className="space-y-3">
        {contacts.map((contact, idx) => {
          const Icon = contact.icon
          return (
            <Card key={idx} className="p-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-3 flex-1">
                  <div className={`p-2 rounded-lg ${contact.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold">{contact.name[language]}</p>
                    <p className="text-xs text-muted-foreground">{contact.phone}</p>
                  </div>
                </div>
                <Button size="sm" variant="outline" className="flex-shrink-0 bg-transparent">
                  {language === "en" ? "Call" : language === "si" ? "හඳුන්වා දෙන්න" : "அழைப்பு"}
                </Button>
              </div>
            </Card>
          )
        })}
      </div>
      <div className="p-3 bg-muted rounded-lg text-xs text-muted-foreground">
        <p className="font-semibold mb-1">
          {language === "en" && "Privacy Notice"}
          {language === "si" && "රහස්‍යතා දැනුම්"}
          {language === "ta" && "தனியுரிமை அறிவிப்பு"}
        </p>
        <p>
          {language === "en" &&
            "Your data is encrypted and only used for emergency response. We never sell or share your information."}
          {language === "si" && "ඔබේ දත්ත සඟවා ඇති අතර ඉවුරුම් ප්‍රතිගාමීතාව සඳහා පමණක් භාවිතා කරනු ලබයි."}
          {language === "ta" && "உங்கள் தரவு மறைகுறியாக்கப்பட்டுள்ளது."}
        </p>
      </div>
    </div>
  )
}
