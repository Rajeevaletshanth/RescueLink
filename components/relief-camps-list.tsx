"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Users, Package, Plus } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import type { District } from "@/lib/constants"

interface ReliefCamp {
  id: string
  name: string
  district: District
  location: string
  capacity: number
  currentOccupancy: number
  supplies: string[]
  contactNumber: string
}

interface ReliefCampsListProps {
  language: "en" | "si" | "ta"
  district: District
  isAdmin?: boolean
}

export function ReliefCampsList({ language, district, isAdmin }: ReliefCampsListProps) {
  const [camps, setCamps] = useState<ReliefCamp[]>([
    {
      id: "1",
      name: "Central Relief Camp",
      district: "Colombo",
      location: "Colombo Sports Club",
      capacity: 500,
      currentOccupancy: 350,
      supplies: ["Food", "Water", "Blankets", "Medical Supplies"],
      contactNumber: "+94 11 234 5678",
    },
    {
      id: "2",
      name: "North Zone Camp",
      district: "Colombo",
      location: "School Grounds, Colombo North",
      capacity: 300,
      currentOccupancy: 280,
      supplies: ["Food", "Shelter", "First Aid"],
      contactNumber: "+94 77 567 8901",
    },
  ])

  const [showAddForm, setShowAddForm] = useState(false)
  const [newCamp, setNewCamp] = useState({
    name: "",
    location: "",
    capacity: "",
    supplies: "",
    contactNumber: "",
  })

  const filteredCamps = camps.filter((c) => c.district === district)

  const handleAddCamp = (e: React.FormEvent) => {
    e.preventDefault()

    const camp: ReliefCamp = {
      id: String(camps.length + 1),
      name: newCamp.name,
      district,
      location: newCamp.location,
      capacity: Number.parseInt(newCamp.capacity) || 0,
      currentOccupancy: 0,
      supplies: newCamp.supplies.split(",").map((s) => s.trim()),
      contactNumber: newCamp.contactNumber,
    }

    setCamps([...camps, camp])
    setShowAddForm(false)
    setNewCamp({ name: "", location: "", capacity: "", supplies: "", contactNumber: "" })
  }

  return (
    <>
      <Card className="p-6 bg-card border border-border">
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Package className="h-6 w-6 text-green-600" />
              <h3 className="font-bold text-lg">
                {language === "en" && "Relief Camps"}
                {language === "si" && "සහාය ගණන්"}
                {language === "ta" && "நிவாரண முகாம்"}
              </h3>
            </div>
            {isAdmin && (
              <Button
                onClick={() => setShowAddForm(true)}
                size="sm"
                className="bg-green-600 hover:bg-green-700 text-white"
              >
                <Plus className="h-4 w-4 mr-1" />
                {language === "en" && "Add Camp"}
                {language === "si" && "ගණන් එක් කරන්න"}
                {language === "ta" && "முகாம் சேர்க்கவும்"}
              </Button>
            )}
          </div>

          {filteredCamps.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <p>
                {language === "en" && "No relief camps in this district"}
                {language === "si" && "මෙම දිස්ත්‍රික්කයේ සහාය ගණන් නැත"}
                {language === "ta" && "இந்த மாவட்டத்தில் நிவாரண முகாம் இல்லை"}
              </p>
            </div>
          ) : (
            <div className="grid gap-4">
              {filteredCamps.map((camp) => (
                <Card key={camp.id} className="p-4 bg-card border border-border">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 space-y-2">
                      <h4 className="font-semibold text-base">{camp.name}</h4>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        {camp.location}
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Users className="h-4 w-4 text-blue-600" />
                        <span>
                          {camp.currentOccupancy} / {camp.capacity}{" "}
                          {language === "en" ? "People" : language === "si" ? "පුද්ගලයින්" : "மக்கள்"}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {camp.supplies.map((supply) => (
                          <span key={supply} className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                            {supply}
                          </span>
                        ))}
                      </div>
                      <div className="text-xs text-muted-foreground">{camp.contactNumber}</div>
                    </div>
                  </div>
                  {/* Capacity bar */}
                  <div className="mt-3 w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-600 h-2 rounded-full"
                      style={{ width: `${(camp.currentOccupancy / camp.capacity) * 100}%` }}
                    />
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </Card>

      {isAdmin && (
        <Dialog open={showAddForm} onOpenChange={setShowAddForm}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {language === "en" && "Add Relief Camp"}
                {language === "si" && "සහාය ගණන් එක් කරන්න"}
                {language === "ta" && "நிவாரண முகாம் சேர்க்கவும்"}
              </DialogTitle>
            </DialogHeader>

            <form onSubmit={handleAddCamp} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold">
                  {language === "en" && "Camp Name"}
                  {language === "si" && "ගණන් නම"}
                  {language === "ta" && "முகாம் பெயர்"}
                </label>
                <input
                  type="text"
                  required
                  value={newCamp.name}
                  onChange={(e) => setNewCamp({ ...newCamp, name: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-md bg-background"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold">
                  {language === "en" && "Location"}
                  {language === "si" && "ස්ථානය"}
                  {language === "ta" && "இருப்பிடம்"}
                </label>
                <input
                  type="text"
                  required
                  value={newCamp.location}
                  onChange={(e) => setNewCamp({ ...newCamp, location: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-md bg-background"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold">
                  {language === "en" && "Capacity"}
                  {language === "si" && "ධාරිතාව"}
                  {language === "ta" && "திறன்"}
                </label>
                <input
                  type="number"
                  required
                  value={newCamp.capacity}
                  onChange={(e) => setNewCamp({ ...newCamp, capacity: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-md bg-background"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold">
                  {language === "en" && "Supplies (comma-separated)"}
                  {language === "si" && "සැපයුම් (කොමා-වෙන්කරන ලද)"}
                  {language === "ta" && "விநியோகங்கள் (கமா-பிரிக்கப்பட்ட)"}
                </label>
                <input
                  type="text"
                  required
                  value={newCamp.supplies}
                  onChange={(e) => setNewCamp({ ...newCamp, supplies: e.target.value })}
                  placeholder="Food, Water, Blankets"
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
                  value={newCamp.contactNumber}
                  onChange={(e) => setNewCamp({ ...newCamp, contactNumber: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-md bg-background"
                />
              </div>

              <Button type="submit" className="w-full bg-green-600 hover:bg-green-700">
                {language === "en" && "Add Camp"}
                {language === "si" && "ගණන් එක් කරන්න"}
                {language === "ta" && "முகாம் சேர்க்கவும்"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      )}
    </>
  )
}
