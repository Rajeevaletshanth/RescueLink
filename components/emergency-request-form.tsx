"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AlertCircle } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { EMERGENCY_TYPES, SRI_LANKA_DISTRICTS, type District } from "@/lib/constants"

interface EmergencyRequestFormProps {
  language: "en" | "si" | "ta"
  userLocation: { lat: number; lng: number } | null
  district: District
}

export function EmergencyRequestForm({ language, userLocation, district }: EmergencyRequestFormProps) {
  const [showForm, setShowForm] = useState(false)
  const [emergencyType, setEmergencyType] = useState("flood")
  const [isAnonymous, setIsAnonymous] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    description: "",
    selectedDistrict: district,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Validation
    if (!formData.description.trim()) {
      alert(
        language === "en"
          ? "Please describe the situation"
          : language === "si"
            ? "තත්ත්වය විස්තර කරන්න"
            : "நிலையை விவரிக்கவும்",
      )
      return
    }

    if (!isAnonymous) {
      if (!formData.name.trim()) {
        alert(language === "en" ? "Please enter your name" : language === "si" ? "නම ඇතුළු කරන්න" : "உங்கள் பெயரை உள்ளிடவும்")
        return
      }
      if (!formData.phone.trim()) {
        alert(
          language === "en"
            ? "Please enter your phone number"
            : language === "si"
              ? "දුරකතන අංකය ඇතුළු කරන්න"
              : "உங்கள் தொலைபேசி எண்ணை உள்ளிடவும்",
        )
        return
      }
    }

    console.log("[v0] Emergency request submitted:", {
      emergencyType,
      isAnonymous,
      formData,
      location: userLocation,
    })

    alert(
      language === "en"
        ? "Emergency request sent! Volunteers will be notified."
        : language === "si"
          ? "ඉවුරුම් ඉල්ලා සිටින්න යවන ලදී! ස්වේච්ඡා සේවකයින් දැනුවත් කරනු ඇත."
          : "அவசர கோரிக்கை அனுப்பப்பட்டது! தன்னார்வலர்களுக்கு அறிவிக்கப்படும்.",
    )

    setShowForm(false)
    setFormData({ name: "", phone: "", description: "", selectedDistrict: district })
    setIsAnonymous(false)
  }

  return (
    <>
      {!showForm ? (
        <div className="space-y-4">
          <div className="text-center mb-6">
            <h2 className="text-3xl md:text-4xl font-bold mb-2 text-balance">
              {language === "en" && "Need Help?"}
              {language === "si" && "උදව් අවශ්‍ය ද?"}
              {language === "ta" && "உதவி தேவையா?"}
            </h2>
            <p className="text-lg text-muted-foreground">
              {language === "en" && "Send an emergency request. Verified rescuers will be notified immediately."}
              {language === "si" && "ඉවුරුම් ඉල්ලා සිටින්න. සත්‍යාපිත ගලවා ගැනුවේ වහාම දැනුවත් කරනු ඇත."}
              {language === "ta" && "அவசர கோரிக்கை அனுப்புக. சரிபார்க்கப்பட்ட மீட்பாளர் உடனடியாக அறிவிக்கப்படுவார்."}
            </p>
          </div>

          <Button
            onClick={() => setShowForm(true)}
            className="w-full h-16 text-xl font-bold bg-gradient-to-r from-destructive to-orange-600 hover:from-destructive/90 hover:to-orange-700 text-white rounded-lg shadow-lg"
          >
            <AlertCircle className="h-6 w-6 mr-2" />
            {language === "en" && "Report Emergency"}
            {language === "si" && "ඉවුරුම් වාර්තා කරන්න"}
            {language === "ta" && "அவசரநிலை பதிவு செய்க"}
          </Button>
        </div>
      ) : null}

      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent className="max-w-2xl max-h-96 overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {language === "en" && "Report Emergency"}
              {language === "si" && "ඉවුරුම් වාර්තා කරන්න"}
              {language === "ta" && "அவசரநிலை பதிவு செய்க"}
            </DialogTitle>
            <DialogDescription>
              {language === "en" && "Provide details about your emergency situation"}
              {language === "si" && "ඔබේ ඉවුරුම් තත්ත්වය පිළිබඳ විස්තර ඉදිරිපත් කරන්න"}
              {language === "ta" && "உங்கள் அவசர நிலை பற்றிய விவரங்களை வழங்கவும்"}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Emergency Type */}
            <div className="space-y-2">
              <label className="text-sm font-semibold">
                {language === "en" && "Type of Emergency"}
                {language === "si" && "ඉවුරුම්ගේ වර්ගය"}
                {language === "ta" && "அவசரநிலையின் வகை"}
              </label>
              <Select value={emergencyType} onValueChange={setEmergencyType}>
                <SelectTrigger className="bg-background border-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(EMERGENCY_TYPES).map(([key, labels]) => (
                    <SelectItem key={key} value={key}>
                      {labels[language]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* District */}
            <div className="space-y-2">
              <label className="text-sm font-semibold">
                {language === "en" && "District"}
                {language === "si" && "දිස්ත්‍රික්කය"}
                {language === "ta" && "மாவட்டம்"}
              </label>
              <Select
                value={formData.selectedDistrict}
                onValueChange={(v) => setFormData({ ...formData, selectedDistrict: v as District })}
              >
                <SelectTrigger className="bg-background border-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {SRI_LANKA_DISTRICTS.map((dist) => (
                    <SelectItem key={dist} value={dist}>
                      {dist}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <label className="text-sm font-semibold">
                {language === "en" && "Describe the situation"}
                {language === "si" && "තත්ත්වය විස්තර කරන්න"}
                {language === "ta" && "நிலையை விவரிக்கவும்"}
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder={
                  language === "en"
                    ? "Provide details about your emergency..."
                    : language === "si"
                      ? "ඔබේ ඉවුරුම් පිළිබඳ විස්තර ඉදිරිපත් කරන්න..."
                      : "உங்கள் அவசரநிலை பற்றிய விவரங்களை வழங்கவும்..."
                }
                className="w-full px-3 py-2 border border-border rounded-md bg-background min-h-20"
              />
            </div>

            {/* Anonymous Checkbox */}
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={isAnonymous}
                onChange={(e) => setIsAnonymous(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm">
                {language === "en"
                  ? "Report anonymously"
                  : language === "si"
                    ? "නිර්නාමව වාර්තා කරන්න"
                    : "அநாமதேயமாக பதிவு செய்க"}
              </span>
            </label>

            {/* Name & Phone (if not anonymous) */}
            {!isAnonymous && (
              <div className="space-y-3 p-3 bg-secondary/10 rounded-lg border border-secondary/20">
                <div className="space-y-2">
                  <label className="text-sm font-semibold">
                    {language === "en" && "Your Name"}
                    {language === "si" && "ඔබේ නම"}
                    {language === "ta" && "உங்கள் பெயர்"}
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder={language === "en" ? "Full name" : language === "si" ? "සම්පූර්ණ නම" : "முழு பெயர்"}
                    className="w-full px-3 py-2 border border-border rounded-md bg-background"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold">
                    {language === "en" && "Phone Number"}
                    {language === "si" && "දුරකතන අංකය"}
                    {language === "ta" && "தொலைபேசி எண்ணை"}
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+94 77 123 4567"
                    className="w-full px-3 py-2 border border-border rounded-md bg-background"
                  />
                </div>
              </div>
            )}

            {/* Submit */}
            <Button type="submit" className="w-full bg-destructive hover:bg-destructive/90 h-12">
              {language === "en" && "Send Emergency Request"}
              {language === "si" && "ඉවුරුම් ඉල්ලා සිටින්න"}
              {language === "ta" && "அவசர கோரிக்கை அனுப்பவும்"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  )
}
