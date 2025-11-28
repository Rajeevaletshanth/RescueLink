"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertCircle, Phone, User, Trash2, Clock } from "lucide-react"
import { EMERGENCY_TYPES, type District } from "@/lib/constants"

interface EmergencyRequest {
  id: string
  type: keyof typeof EMERGENCY_TYPES
  district: District
  description: string
  name?: string
  phone?: string
  anonymous: boolean
  timestamp: Date
  status: "pending" | "in-progress" | "resolved"
  isSpam: boolean
}

interface EmergencyRequestsDashboardProps {
  language: "en" | "si" | "ta"
  district: District
}

export function EmergencyRequestsDashboard({ language, district }: EmergencyRequestsDashboardProps) {
  const [requests, setRequests] = useState<EmergencyRequest[]>([
    {
      id: "1",
      type: "flood",
      district: "Colombo",
      description: "Heavy flooding in residential area, family stranded",
      name: "Anura Silva",
      phone: "+94 77 123 4567",
      anonymous: false,
      timestamp: new Date(Date.now() - 15 * 60000),
      status: "in-progress",
      isSpam: false,
    },
    {
      id: "2",
      type: "evacuation",
      district: "Colombo",
      description: "Need evacuation urgently",
      anonymous: true,
      timestamp: new Date(Date.now() - 45 * 60000),
      status: "pending",
      isSpam: false,
    },
    {
      id: "3",
      type: "food",
      district: "Colombo",
      description: "Food supplies running out",
      name: "Priya Sharma",
      phone: "+94 76 543 2109",
      anonymous: false,
      timestamp: new Date(Date.now() - 2 * 60 * 60000),
      status: "pending",
      isSpam: false,
    },
  ])

  const filteredRequests = requests.filter((r) => r.district === district)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "in-progress":
        return "bg-blue-100 text-blue-800"
      case "resolved":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getEmergencyTypeColor = (type: string) => {
    if (type === "flood" || type === "evacuation" || type === "trapped") return "text-red-600 bg-red-50"
    if (type === "medical") return "text-purple-600 bg-purple-50"
    return "text-blue-600 bg-blue-50"
  }

  const formatTime = (date: Date) => {
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)

    if (diffMins < 1) return language === "en" ? "Just now" : language === "si" ? "දැන්" : "இப்போது"
    if (diffMins < 60) {
      const label = language === "en" ? "mins ago" : language === "si" ? "මිනිත්තු ඉස්ස" : "நிமிடங்களுக்கு முன்"
      return `${diffMins} ${label}`
    }
    if (diffHours < 24) {
      const label = language === "en" ? "hours ago" : language === "si" ? "පැය ඉස්ස" : "மணிநேரங்களுக்கு முன்"
      return `${diffHours} ${label}`
    }
    return date.toLocaleDateString()
  }

  const handleDelete = (id: string) => {
    setRequests(requests.filter((r) => r.id !== id))
  }

  return (
    <Card className="p-6 bg-card border border-border">
      <div className="space-y-4">
        <div className="flex items-center gap-3 mb-6">
          <AlertCircle className="h-6 w-6 text-red-600" />
          <h3 className="font-bold text-lg">
            {language === "en" && `Active Requests in ${district}`}
            {language === "si" && `${district}ෙහි සක්‍රිය ඉල්ලා සිටින්න`}
            {language === "ta" && `${district}ல் செயல்படும் கோரிக்கைகள்`}
          </h3>
          <span className="ml-auto bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">
            {filteredRequests.length}
          </span>
        </div>

        {filteredRequests.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <p>
              {language === "en" && "No active emergency requests"}
              {language === "si" && "සක්‍රිය ඉවුරුම් ඉල්ලා සිටින්න නැත"}
              {language === "ta" && "செயல்படும் அவசர கோரிக்கைகள் இல்லை"}
            </p>
          </div>
        ) : (
          <div className="grid gap-4 max-h-96 overflow-y-auto">
            {filteredRequests.map((request) => (
              <Card
                key={request.id}
                className={`p-4 border-l-4 ${
                  request.isSpam ? "border-l-destructive bg-card" : "border-l-primary bg-card"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 space-y-2">
                    {/* Emergency Type & Status */}
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-xs font-semibold px-2 py-1 rounded ${getEmergencyTypeColor(request.type)}`}
                      >
                        {EMERGENCY_TYPES[request.type as keyof typeof EMERGENCY_TYPES][language]}
                      </span>
                      <span className={`text-xs font-semibold px-2 py-1 rounded ${getStatusColor(request.status)}`}>
                        {request.status === "pending"
                          ? language === "en"
                            ? "Pending"
                            : language === "si"
                              ? "ඉතිරිව ඇත"
                              : "நிலுவையில்"
                          : request.status === "in-progress"
                            ? language === "en"
                              ? "In Progress"
                              : language === "si"
                                ? "පිහිටා ඇත"
                                : "ஜாரி"
                            : language === "en"
                              ? "Resolved"
                              : language === "si"
                                ? "විසඳා ඇත"
                                : "தீர்க்கப்பட்டது"}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-sm font-medium">{request.description}</p>

                    {/* Contact Info */}
                    <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                      {!request.anonymous && request.name && (
                        <div className="flex items-center gap-1">
                          <User className="h-3 w-3" />
                          {request.name}
                        </div>
                      )}
                      {!request.anonymous && request.phone && (
                        <div className="flex items-center gap-1">
                          <Phone className="h-3 w-3" />
                          {request.phone}
                        </div>
                      )}
                      {request.anonymous && (
                        <div className="italic">
                          {language === "en" ? "Anonymous report" : language === "si" ? "නිර්නාමික වාර්තා" : "அநாமதேய அறிக்கை"}
                        </div>
                      )}
                      <div className="flex items-center gap-1 ml-auto">
                        <Clock className="h-3 w-3" />
                        {formatTime(request.timestamp)}
                      </div>
                    </div>
                  </div>

                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleDelete(request.id)}
                    className="text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </Card>
  )
}
