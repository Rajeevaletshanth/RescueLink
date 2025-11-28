"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { UserPlus, Mail, Phone, MapPin, Briefcase } from "lucide-react"
import Link from "next/link"
import { SRI_LANKA_DISTRICTS, PROFESSIONS, type District } from "@/lib/constants"

interface VolunteerRegistration {
  name: string
  email: string
  password: string
  phone: string
  district: District
  profession: string
  availability: string
}

export default function VolunteerRegisterPage() {
  const [formData, setFormData] = useState<VolunteerRegistration>({
    name: "",
    email: "",
    password: "",
    phone: "",
    district: "Colombo",
    profession: "rescuer",
    availability: "available",
  })

  const [showPassword, setShowPassword] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Store volunteer data in localStorage (in production, this would be a backend API)
    const volunteers = JSON.parse(localStorage.getItem("volunteers") || "[]")
    const newVolunteer = {
      id: Date.now().toString(),
      ...formData,
      verified: false,
      rating: 0,
    }
    volunteers.push(newVolunteer)
    localStorage.setItem("volunteers", JSON.stringify(volunteers))
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-md p-8 text-center space-y-6">
          <div className="bg-green-500/20 p-4 rounded-full w-fit mx-auto">
            <UserPlus className="h-8 w-8 text-green-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold mb-2">Application Submitted!</h1>
            <p className="text-muted-foreground">
              Your volunteer application has been submitted for verification. You'll be notified once approved.
            </p>
          </div>
          <Link href="/volunteer/login">
            <Button className="w-full bg-primary hover:bg-primary/90">Return to Login</Button>
          </Link>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-2xl mx-auto">
        <Link href="/">
          <Button variant="outline" className="mb-6 bg-transparent">
            ← Back Home
          </Button>
        </Link>

        <Card className="p-8 space-y-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">Become a Volunteer</h1>
            <p className="text-muted-foreground">Join our network to help people during emergencies</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name */}
            <div className="space-y-2">
              <label className="text-sm font-semibold">Full Name *</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Your full name"
                className="w-full px-3 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label className="text-sm font-semibold flex items-center gap-2">
                <Mail className="h-4 w-4" />
                Email Address *
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="your@email.com"
                className="w-full px-3 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label className="text-sm font-semibold">Password *</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="Create a secure password"
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground text-sm"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <label className="text-sm font-semibold flex items-center gap-2">
                <Phone className="h-4 w-4" />
                Contact Number *
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+94 77 123 4567"
                className="w-full px-3 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* District */}
            <div className="space-y-2">
              <label className="text-sm font-semibold flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Your District *
              </label>
              <Select
                value={formData.district}
                onValueChange={(v) => setFormData({ ...formData, district: v as District })}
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

            {/* Profession */}
            <div className="space-y-2">
              <label className="text-sm font-semibold flex items-center gap-2">
                <Briefcase className="h-4 w-4" />
                Profession/Role *
              </label>
              <Select value={formData.profession} onValueChange={(v) => setFormData({ ...formData, profession: v })}>
                <SelectTrigger className="bg-background border-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(PROFESSIONS).map(([key, value]) => (
                    <SelectItem key={key} value={key}>
                      {value.en}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Availability */}
            <div className="space-y-2">
              <label className="text-sm font-semibold">Availability Status *</label>
              <Select
                value={formData.availability}
                onValueChange={(v) => setFormData({ ...formData, availability: v })}
              >
                <SelectTrigger className="bg-background border-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="available">Always Available</SelectItem>
                  <SelectItem value="weekends">Weekends Only</SelectItem>
                  <SelectItem value="evenings">Evenings Only</SelectItem>
                  <SelectItem value="on-call">On-Call</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button type="submit" className="w-full bg-primary hover:bg-primary/90 h-12">
              Submit Application
            </Button>
          </form>

          <div className="pt-6 border-t border-border">
            <p className="text-sm text-muted-foreground text-center">
              Already a volunteer?{" "}
              <Link href="/volunteer/login" className="text-primary font-semibold hover:underline">
                Login here
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </div>
  )
}
