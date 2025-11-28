"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, AlertCircle, Users, MapPin, Phone } from "lucide-react"

interface Volunteer {
  id: string
  name: string
  role: "rescuer" | "medic" | "coordinator" | "checker"
  verified: boolean
  verificationDate: string
  currentLocation: string
  status: "active" | "on-duty" | "off-duty"
  emergenciesResolved: number
  rating: number
}

interface VolunteerDashboardProps {
  language: "en" | "si" | "ta"
}

export function VolunteerDashboard({ language }: VolunteerDashboardProps) {
  const [isVerifying, setIsVerifying] = useState(false)
  const [volunteers] = useState<Volunteer[]>([
    {
      id: "1",
      name: "Ravi Kumar",
      role: "rescuer",
      verified: true,
      verificationDate: "2025-01-15",
      currentLocation: "Central District",
      status: "on-duty",
      emergenciesResolved: 34,
      rating: 4.9,
    },
    {
      id: "2",
      name: "Priya Silva",
      role: "medic",
      verified: true,
      verificationDate: "2025-01-10",
      currentLocation: "North Zone",
      status: "on-duty",
      emergenciesResolved: 28,
      rating: 4.8,
    },
    {
      id: "3",
      name: "Sampath Wickramasuriya",
      role: "coordinator",
      verified: true,
      verificationDate: "2025-01-05",
      currentLocation: "Central Hub",
      status: "active",
      emergenciesResolved: 156,
      rating: 4.95,
    },
  ])

  const roleLabels = {
    rescuer: { en: "Rescuer", si: "ගලවා ගැනුවා", ta: "மீட்பாளர்" },
    medic: { en: "Medic", si: "වෛද්‍ය", ta: "மருத்துவர்" },
    coordinator: { en: "Coordinator", si: "සම්බන්ධකරු", ta: "ஒருங்கிணைப்பாளர்" },
    checker: { en: "Fact Checker", si: "කරුණු පරීක්ෂක", ta: "உண்மை சோதனாதிகாரி" },
  }

  const statusColors = {
    "on-duty": "bg-primary/20 text-primary",
    active: "bg-green-500/20 text-green-700 dark:text-green-400",
    "off-duty": "bg-muted text-muted-foreground",
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">
          {language === "en" && "Verified Volunteers & Rescuers"}
          {language === "si" && "සත්‍යාපිත ස්වේච්ඡා සේවකයින් සහ ගලවා ගැනුවේ"}
          {language === "ta" && "சரிபார்க்கப்பட்ட தன்னார்வலர்கள் மற்றும் மீட்பாளர்கள்"}
        </h2>
        <p className="text-muted-foreground">
          {language === "en" && "Only verified professionals with background checks provide emergency assistance"}
          {language === "si" && "පසුබිම් පරීක්ෂණ සහිත සත්‍යාපිත වෙළුන්දුවරුන් පමණක්"}
          {language === "ta" && "பின்னணி சரிபார்ப்பு සহ சரிபார்க்கப்பட்ட நிபுணர்கள் மட்டுமே"}
        </p>
      </div>

      <div className="grid gap-4">
        {volunteers.map((volunteer) => (
          <Card key={volunteer.id} className="p-4 border-l-4 border-l-primary">
            <div className="flex items-start justify-between gap-4 mb-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-lg">{volunteer.name}</h3>
                  {volunteer.verified && <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />}
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">{roleLabels[volunteer.role][language]}</Badge>
                  <Badge className={statusColors[volunteer.status]}>
                    {volunteer.status === "on-duty"
                      ? language === "en"
                        ? "On Duty"
                        : language === "si"
                          ? "වැඩේ එක"
                          : "பணிகளில்"
                      : volunteer.status === "active"
                        ? language === "en"
                          ? "Available"
                          : language === "si"
                            ? "ලබ්ධ"
                            : "கிடைக்கிறது"
                        : language === "en"
                          ? "Off Duty"
                          : language === "si"
                            ? "වැඩෙන්න"
                            : "பணியை நிறுத்தவும்"}
                  </Badge>
                </div>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-lg font-bold text-primary">{volunteer.rating}⭐</p>
                <p className="text-xs text-muted-foreground">
                  {volunteer.emergenciesResolved}{" "}
                  {language === "en" ? "resolved" : language === "si" ? "විසඳුවේ" : "தீர்க்கப்பட்ட"}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>{volunteer.currentLocation}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <AlertCircle className="h-4 w-4" />
                <span>
                  {language === "en" ? "Verified" : language === "si" ? "සත්‍යාපිත" : "சரிபார்க்கப்பட்ட"}{" "}
                  {volunteer.verificationDate}
                </span>
              </div>
            </div>

            <div className="flex gap-2">
              <Button size="sm" className="flex-1 gap-2">
                <Phone className="h-4 w-4" />
                {language === "en" ? "Contact" : language === "si" ? "සම්බන්ධ" : "தொடர்பு"}
              </Button>
              <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                {language === "en" ? "Request Help" : language === "si" ? "උදව් ඉල්ලා සිටින්න" : "உதவி கோரவும்"}
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-6 bg-primary/5 border-primary/50">
        <div className="flex items-start gap-4 mb-4">
          <Users className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
          <div className="flex-1">
            <h3 className="font-semibold mb-2">
              {language === "en" && "Become a Verified Volunteer"}
              {language === "si" && "සත්‍යාපිත ස්වේච්ඡා සේවකයා වන්න"}
              {language === "ta" && "சரிபார்க்கப்பட்ட தன்னார்வலர் ஆகுங்கள்"}
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              {language === "en"
                ? "Help coordinate rescue operations, provide medical assistance, or verify information. All volunteers undergo background checks."
                : language === "si"
                  ? "ගලවා ගැනීම් ක්‍රියාකලাප සම්බන්ධ කරන්න, වෛද්‍ය උදව් සපයන්න, හෝ තොරතුරු සත්‍යාපනය කරන්න."
                  : "மீட்பு நடவடிக்கைகளை ஒருங்கிணைக்க, மருத్त્वचिकित्सा உதவி প्रदान करें, या जानकारी की पुष्टि करें।"}
            </p>
          </div>
        </div>
        <Button className="w-full bg-primary hover:bg-primary/90 text-white">
          {language === "en" ? "Apply Now" : language === "si" ? "දැන් ඉල්ලා සිටින්න" : "இப்போது விண்ணப்பிக்கவும்"}
        </Button>
      </Card>
    </div>
  )
}
