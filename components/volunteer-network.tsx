"use client"

import type React from "react"
import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, CheckCircle } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { PROFESSIONS, type District } from "@/lib/constants"

interface Volunteer {
  id: string
  name: string
  contactNumber: string
  availability: string
  location: District
  profession: string
  rating: number
  verified: boolean
}

interface VolunteerNetworkProps {
  language: "en" | "si" | "ta"
  district: District
  isAdmin?: boolean
}

export function VolunteerNetwork({ language, district, isAdmin }: VolunteerNetworkProps) {
  const [showApplicationForm, setShowApplicationForm] = useState(false)
  const [volunteers, setVolunteers] = useState<Volunteer[]>([
    {
      id: "1",
      name: "Ravi Kumar",
      contactNumber: "+94 77 123 4567",
      availability: "available",
      location: "Colombo",
      profession: "rescuer",
      rating: 4.8,
      verified: true,
    },
    {
      id: "2",
      name: "Priya Silva",
      contactNumber: "+94 76 543 2109",
      availability: "available",
      location: "Colombo",
      profession: "medic",
      rating: 4.9,
      verified: true,
    },
    {
      id: "3",
      name: "Anura Fernando",
      contactNumber: "+94 75 987 6543",
      availability: "weekends",
      location: "Gampaha",
      profession: "coordinator",
      rating: 4.5,
      verified: true,
    },
  ])

  const [formData, setFormData] = useState({
    name: "",
    contactNumber: "",
    availability: "available",
    location: district,
    profession: "rescuer",
  })

  const filteredVolunteers = volunteers.filter((v) => v.location === district && v.verified)

  const handleSubmitApplication = (e: React.FormEvent) => {
    e.preventDefault()

    const newVolunteer: Volunteer = {
      id: String(volunteers.length + 1),
      ...formData,
      rating: 0,
      verified: false,
    }

    setVolunteers([...volunteers, newVolunteer])
    setShowApplicationForm(false)
    setFormData({ name: "", contactNumber: "", availability: "available", location: district, profession: "rescuer" })

    alert(
      language === "en"
        ? "Application submitted! Admins will verify your profile."
        : language === "si"
          ? "ඉල්ලා සිටින්න ඉදිරිපත් කරන ලදී! පරිපාලකයින් ඔබේ පැතිකඩ සත්‍යාපනය කරනු ඇත."
          : "விண்ணப்பம் சமர்ப்பிக்கப்பட்டது! நிர்வாகிகள் உங்கள் சுயவிவரத்தை சரிபார்ப்பார்கள்.",
    )
  }

  return (
    <>
      <Card className="p-6 bg-card border border-border">
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <Users className="h-6 w-6 text-purple-600 flex-shrink-0 mt-1" />
            <div className="flex-1">
              <h3 className="font-bold text-lg mb-1">
                {language === "en" && `Volunteers in ${district}`}
                {language === "si" && `${district}ෙහි ස්වේච්ඡා සේවකයින්`}
                {language === "ta" && `${district}ல் தன்னார்வலர்கள்`}
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                {language === "en"
                  ? "Verified rescuers ready to help"
                  : language === "si"
                    ? "උදව් කිරීමට සූදානම් සත්‍යාපිත සේවකයින් තවම නැත"
                    : "உதவிக்கு ப్రస్తుత சரிபார்க்கப்பட்ட மீட்பாளர்"}
              </p>
              <Button
                onClick={() => setShowApplicationForm(true)}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white"
              >
                {language === "en" && "Become a Volunteer"}
                {language === "si" && "ස්වේච්ඡා සේවකයා වන්න"}
                {language === "ta" && "தன்னார்வலர் ஆகுங்கள்"}
              </Button>
            </div>
          </div>

          {/* Sample Volunteers */}
          <div className="mt-6 pt-6 border-t border-purple-100">
            {filteredVolunteers.length === 0 ? (
              <div className="text-center py-4 text-muted-foreground text-sm">
                {language === "en"
                  ? "No verified volunteers in this district yet"
                  : language === "si"
                    ? "මෙම දිස්ත්‍රික්කයේ සත්‍යාපිත ස්වේච්ඡා සේවකයින් තවම නැත"
                    : "இந்த மாவட்டத்தில் இன்னும் சரிபார்க்கப்பட்ட தன்னார்வலர்கள் இல்லை"}
              </div>
            ) : (
              <>
                <p className="text-sm font-semibold mb-3">
                  {language === "en" && "Active Volunteers"}
                  {language === "si" && "ක්‍රියාශීල ස්වේච්ඡා සේවකයින්"}
                  {language === "ta" && "செயல்பட்ட தன்னார்வலர்கள்"}
                </p>
                <div className="grid gap-4">
                  {filteredVolunteers.map((volunteer) => (
                    <Card key={volunteer.id} className="p-4 bg-card border border-border">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 flex-1">
                          <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                          <div className="min-w-0">
                            <p className="font-semibold text-sm">{volunteer.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {PROFESSIONS[volunteer.profession as keyof typeof PROFESSIONS][language]} • ⭐{" "}
                              {volunteer.rating}
                            </p>
                          </div>
                        </div>
                        <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded whitespace-nowrap ml-2">
                          {volunteer.availability === "available"
                            ? language === "en"
                              ? "Available"
                              : language === "si"
                                ? "ලබ්ධ"
                                : "கிடைக்கிறது"
                            : language === "en"
                              ? "Limited"
                              : language === "si"
                                ? "සීමිත"
                                : "வரம்பு"}
                        </span>
                      </div>
                    </Card>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </Card>

      {/* Application Dialog */}
      <Dialog open={showApplicationForm} onOpenChange={setShowApplicationForm}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              {language === "en" && "Become a Verified Volunteer"}
              {language === "si" && "සත්‍යාපිත ස්වේච්ඡා සේවකයා වන්න"}
              {language === "ta" && "சரிபார்க்கப்பட்ட தன்னார்வலர் ஆகுங்கள்"}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmitApplication} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold">
                {language === "en" && "Full Name"}
                {language === "si" && "සම්පූර්ණ නම"}
                {language === "ta" && "முழு பெயர்"}
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 border border-border rounded-md bg-background"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold">
                {language === "en" && "Contact Number"}
                {language === "si" && "සම්බන්ධතා අංකය"}
                {language === "ta" && "தொடர்பு번호"}
              </label>
              <input
                type="tel"
                required
                value={formData.contactNumber}
                onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
                className="w-full px-3 py-2 border border-border rounded-md bg-background"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold">
                {language === "en" && "Profession"}
                {language === "si" && "වෘත්තිය"}
                {language === "ta" && "தொழில்"}
              </label>
              <Select value={formData.profession} onValueChange={(v) => setFormData({ ...formData, profession: v })}>
                <SelectTrigger className="bg-background border-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(PROFESSIONS).map(([key, labels]) => (
                    <SelectItem key={key} value={key}>
                      {labels[language]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold">
                {language === "en" && "Availability"}
                {language === "si" && "ලබ්ධතාව"}
                {language === "ta" && "இருப்பு"}
              </label>
              <Select
                value={formData.availability}
                onValueChange={(v) => setFormData({ ...formData, availability: v })}
              >
                <SelectTrigger className="bg-background border-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="available">
                    {language === "en" ? "Available Now" : language === "si" ? "දැන් ලබ්ධ" : "இப்போது கிடைக்கிறது"}
                  </SelectItem>
                  <SelectItem value="weekends">
                    {language === "en" ? "Weekends" : language === "si" ? "සපතින" : "வாரஇறுதிகளில்"}
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700">
              {language === "en" && "Submit Application"}
              {language === "si" && "ඉල්ලා සිටින්න ඉදිරිපත් කරන්න"}
              {language === "ta" && "விண்ணப்பத்தை சமர்ப்பிக்கவும்"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  )
}
