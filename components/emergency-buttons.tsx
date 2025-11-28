"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { AlertCircle, MapPin, Users, RadioTower } from "lucide-react"

interface EmergencyButtonsProps {
  language: "en" | "si" | "ta"
}

export function EmergencyButtons({ language }: EmergencyButtonsProps) {
  const [selectedAction, setSelectedAction] = useState<string | null>(null)

  const actions = [
    {
      id: "report",
      label: {
        en: "Report Emergency",
        si: "ඉවුරුම් වාර්තා කරන්න",
        ta: "அவசரநிலை பதிவு செய்க",
      },
      icon: AlertCircle,
      color: "bg-destructive hover:bg-destructive/90",
    },
    {
      id: "rescue",
      label: {
        en: "Request Rescue",
        si: "ගලවා ගැනීම ඉල්ලා සිටින්න",
        ta: "மீட்பு கோரவும்",
      },
      icon: RadioTower,
      color: "bg-orange-600 hover:bg-orange-700",
    },
    {
      id: "shelters",
      label: {
        en: "Find Safe Zones",
        si: "ආරක්ෂිත অঞ්ചල සොයන්න",
        ta: "பாதுகாப்பான மண்டலங்களைக் கண்டறியவும்",
      },
      icon: MapPin,
      color: "bg-primary hover:bg-primary/90",
    },
    {
      id: "family",
      label: {
        en: "Find Family",
        si: "පවුල සොයන්න",
        ta: "குடும்பத்தைக் கண்டறியவும்",
      },
      icon: Users,
      color: "bg-teal-600 hover:bg-teal-700",
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl md:text-2xl font-bold mb-2 text-balance">
          {language === "en" && "What do you need?"}
          {language === "si" && "ඔබට කුමක් අවශ්‍ය ද?"}
          {language === "ta" && "நீங்கள் என்ன தேவை?"}
        </h2>
        <p className="text-muted-foreground">
          {language === "en" && "Click on any action below. All reports are verified and handled with utmost care."}
          {language === "si" && "පහතින් ඕනෑම ක්‍රියාවලිය ක්ලික් කරන්න. සියලු වාර්තා සත්‍යාපනය කරනු ලබන ලද හා අතිමනෝරම්ය සඳහා හසුරුවනු ලබයි."}
          {language === "ta" && "கீழே உள்ள ஏதேனும் செயலைக் கிளிக் செய்யவும்."}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {actions.map((action) => {
          const Icon = action.icon
          return (
            <Button
              key={action.id}
              onClick={() => setSelectedAction(action.id)}
              className={`${action.color} h-auto py-6 px-4 text-white rounded-lg transition-all flex flex-col gap-2 items-start justify-center text-lg font-semibold shadow-lg hover:shadow-xl`}
            >
              <Icon className="h-6 w-6" />
              <span className="text-left text-balance">{action.label[language]}</span>
            </Button>
          )
        })}
      </div>

      {selectedAction === "report" && (
        <Card className="p-6 border-primary/50 bg-primary/5">
          <h3 className="font-bold text-lg mb-4">
            {language === "en" ? "Report Emergency" : language === "si" ? "ඉවුරුම් වාර්තා කරන්න" : "அவசரநிலை பதிவு செய்க"}
          </h3>
          <form className="space-y-4">
            <input
              type="text"
              placeholder={
                language === "en" ? "What is happening?" : language === "si" ? "කුමක් සිදු වෙමින් පවතී ද?" : "என்ன நடக்கிறது?"
              }
              className="w-full px-3 py-2 border border-border rounded-md bg-background"
            />
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="w-4 h-4" />
              <span className="text-sm">
                {language === "en"
                  ? "Report anonymously"
                  : language === "si"
                    ? "නිර්නාමව වාර්තා කරන්න"
                    : "அநாமதேயமாக பதிவு செய்க"}
              </span>
            </label>
            <Button className="w-full bg-destructive hover:bg-destructive/90">
              {language === "en" ? "Submit Report" : language === "si" ? "වාර්තා ඉදිරිපත් කරන්න" : "அறிக்கை சமர்ப்பிக்க"}
            </Button>
          </form>
        </Card>
      )}

      {selectedAction === "rescue" && (
        <Card className="p-6 border-orange-600/50 bg-orange-600/5">
          <h3 className="font-bold text-lg mb-4">
            {language === "en" ? "Request Rescue" : language === "si" ? "ගලවා ගැනීම ඉල්ලා සිටින්න" : "மீட்பு கோரவும்"}
          </h3>
          <form className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold">
                {language === "en" ? "Your Location" : language === "si" ? "ඔබේ ස්ථානය" : "உங்கள் இருப்பிடம்"}
              </label>
              <Button type="button" variant="outline" className="w-full bg-transparent">
                <MapPin className="h-4 w-4 mr-2" />
                {language === "en"
                  ? "Use My Location"
                  : language === "si"
                    ? "මගේ ස්ථානය භාවිතා කරන්න"
                    : "என் இருப்பிடத்தைப் பயன்படுத்தவும்"}
              </Button>
            </div>
            <input
              type="text"
              placeholder={
                language === "en"
                  ? "How many people need rescue?"
                  : language === "si"
                    ? "කී දෙනෙකු ගලවා ගැනීම අවශ්‍ය ද?"
                    : "எத்தனை பேர் மீட்பு தேவை?"
              }
              className="w-full px-3 py-2 border border-border rounded-md bg-background"
            />
            <Button className="w-full bg-orange-600 hover:bg-orange-700 text-white">
              {language === "en" ? "Send SOS" : language === "si" ? "SOS යවන්න" : "SOS அனுப்பவும்"}
            </Button>
          </form>
        </Card>
      )}

      {selectedAction === "shelters" && (
        <Card className="p-6 border-primary/50 bg-primary/5">
          <h3 className="font-bold text-lg mb-4">
            {language === "en"
              ? "Nearby Safe Zones"
              : language === "si"
                ? "අසල පිහිටි ආරක්ෂිත අඩවි"
                : "அقريب பாதுகாப்பான மண்டலங்கள்"}
          </h3>
          <div className="space-y-3">
            {[
              { name: "Community Center", distance: "0.8 km", capacity: "500 people" },
              { name: "High School Gym", distance: "1.2 km", capacity: "300 people" },
              { name: "Sports Complex", distance: "2.1 km", capacity: "1000 people" },
            ].map((shelter, idx) => (
              <div key={idx} className="p-3 border border-border rounded-md">
                <h4 className="font-semibold">{shelter.name}</h4>
                <p className="text-sm text-muted-foreground">
                  {shelter.distance} • {language === "en" ? "Capacity" : language === "si" ? "ධාරිතාව" : "திறன்"}:{" "}
                  {shelter.capacity}
                </p>
              </div>
            ))}
          </div>
        </Card>
      )}

      {selectedAction === "family" && (
        <Card className="p-6 border-teal-600/50 bg-teal-600/5">
          <h3 className="font-bold text-lg mb-4">
            {language === "en"
              ? "Find Family Members"
              : language === "si"
                ? "පවුල සদස්‍යවරු සොයන්න"
                : "குடும்ப உறுப்பினர்களைக் கண்டறியவும்"}
          </h3>
          <form className="space-y-4">
            <input
              type="text"
              placeholder={
                language === "en"
                  ? "Enter family member name"
                  : language === "si"
                    ? "පවුල සদස්‍ය නම ඇතුළත් කරන්න"
                    : "குடும்ப உறுப்பினர் பெயர் உள்ளிடவும்"
              }
              className="w-full px-3 py-2 border border-border rounded-md bg-background"
            />
            <Button className="w-full bg-teal-600 hover:bg-teal-700 text-white">
              {language === "en" ? "Search Registry" : language === "si" ? "ලේඛනය සොයන්න" : "பதிவேட்டைத் தேடவும்"}
            </Button>
          </form>
        </Card>
      )}
    </div>
  )
}
