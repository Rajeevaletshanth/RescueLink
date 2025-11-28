"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { AlertCircle, Lock, Trash2, CheckCircle, X, Users, Shield, Package } from "lucide-react"
import Link from "next/link"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { SRI_LANKA_DISTRICTS, PROFESSIONS, type District } from "@/lib/constants"

interface PendingVolunteer {
  id: string
  name: string
  phone: string
  profession: string
  location: District
  availability: string
  appliedAt: string
}

interface EmergencyRequest {
  id: string
  type: string
  location: District
  description: string
  name?: string
  phone?: string
  anonymous: boolean
  timestamp: string
  status: "pending" | "approved"
  isSpam: boolean
}

interface ReliefCamp {
  id: string
  name: string
  district: District
  location: string
  capacity: number
  currentOccupancy: number
  contactNumber: string
  campType: "shelter" | "medical" | "relief"
}

export default function VerifyVolunteersPage() {
  const [password, setPassword] = useState("")
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [activeTab, setActiveTab] = useState<"volunteers" | "requests" | "camps">("volunteers")
  const [selectedDistrict, setSelectedDistrict] = useState<District>("Colombo")

  const [pendingVolunteers, setPendingVolunteers] = useState<PendingVolunteer[]>([
    {
      id: "v1",
      name: "Kumara Perera",
      phone: "+94 77 234 5678",
      profession: "rescuer",
      location: "Colombo",
      availability: "available",
      appliedAt: "2025-01-28 14:30",
    },
    {
      id: "v2",
      name: "Nisha Gupta",
      phone: "+94 76 345 6789",
      profession: "medic",
      location: "Colombo",
      availability: "weekends",
      appliedAt: "2025-01-28 12:15",
    },
    {
      id: "v3",
      name: "Arjun Silva",
      phone: "+94 75 456 7890",
      profession: "coordinator",
      location: "Gampaha",
      availability: "available",
      appliedAt: "2025-01-28 10:00",
    },
  ])

  const [emergencyRequests, setEmergencyRequests] = useState<EmergencyRequest[]>([
    {
      id: "r1",
      type: "Flood",
      location: "Colombo",
      description: "House submerged in water",
      name: "Anura Silva",
      phone: "+94 77 123 4567",
      anonymous: false,
      timestamp: "2025-01-28 10:30",
      status: "pending",
      isSpam: false,
    },
    {
      id: "r2",
      type: "Evacuation",
      location: "Colombo",
      description: "Need help evacuating elderly family members",
      name: "Priya Kumar",
      phone: "+94 76 543 2109",
      anonymous: false,
      timestamp: "2025-01-28 09:45",
      status: "approved",
      isSpam: false,
    },
    {
      id: "r3",
      type: "Food",
      location: "Colombo",
      description: "TEST TEST TEST",
      anonymous: true,
      timestamp: "2025-01-28 08:20",
      status: "pending",
      isSpam: true,
    },
  ])

  const [reliefCamps, setReliefCamps] = useState<ReliefCamp[]>([
    {
      id: "c1",
      name: "Central Relief Camp",
      district: "Colombo",
      location: "Colombo Sports Club",
      capacity: 500,
      currentOccupancy: 350,
      contactNumber: "+94 11 234 5678",
      campType: "relief",
    },
    {
      id: "c2",
      name: "North Zone Camp",
      district: "Gampaha",
      location: "School Grounds, Gampaha",
      capacity: 300,
      currentOccupancy: 120,
      contactNumber: "+94 77 567 8901",
      campType: "medical",
    },
  ])

  const [showCampForm, setShowCampForm] = useState(false)
  const [newCamp, setNewCamp] = useState({
    name: "",
    location: "",
    capacity: "",
    contactNumber: "",
    campType: "relief",
  })

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === "savesrilanka") {
      setIsAuthenticated(true)
    } else {
      alert("Incorrect password")
      setPassword("")
    }
  }

  const handleApproveVolunteer = (id: string) => {
    setPendingVolunteers(pendingVolunteers.filter((v) => v.id !== id))
    alert("Volunteer approved and added to network!")
  }

  const handleRejectVolunteer = (id: string) => {
    setPendingVolunteers(pendingVolunteers.filter((v) => v.id !== id))
  }

  const handleApproveRequest = (id: string) => {
    setEmergencyRequests(emergencyRequests.map((r) => (r.id === id ? { ...r, status: "approved" } : r)))
  }

  const handleDeleteRequest = (id: string) => {
    if (confirm("Delete this request?")) {
      setEmergencyRequests(emergencyRequests.filter((r) => r.id !== id))
    }
  }

  const handleAddCamp = (e: React.FormEvent) => {
    e.preventDefault()

    const camp: ReliefCamp = {
      id: String(reliefCamps.length + 1),
      name: newCamp.name,
      district: selectedDistrict,
      location: newCamp.location,
      capacity: Number.parseInt(newCamp.capacity) || 0,
      currentOccupancy: 0,
      contactNumber: newCamp.contactNumber,
      campType: newCamp.campType as "shelter" | "medical" | "relief",
    }

    setReliefCamps([...reliefCamps, camp])
    setShowCampForm(false)
    setNewCamp({ name: "", location: "", capacity: "", contactNumber: "", campType: "relief" })
    alert("Camp added successfully!")
  }

  const handleDeleteCamp = (id: string) => {
    if (confirm("Delete this relief camp?")) {
      setReliefCamps(reliefCamps.filter((c) => c.id !== id))
    }
  }

  const filteredVolunteers = pendingVolunteers.filter((v) => v.location === selectedDistrict)
  const filteredRequests = emergencyRequests.filter((r) => r.location === selectedDistrict)
  const filteredCamps = reliefCamps.filter((c) => c.district === selectedDistrict)

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-secondary/10 flex items-center justify-center p-4">
        <Card className="w-full max-w-md p-8 space-y-6 shadow-lg">
          <div className="flex justify-center">
            <div className="bg-destructive/20 p-4 rounded-full">
              <Lock className="h-8 w-8 text-destructive" />
            </div>
          </div>

          <div className="text-center">
            <h1 className="text-2xl font-bold mb-2">Admin Access</h1>
            <p className="text-muted-foreground">Verify Volunteers & Manage Requests</p>
          </div>

          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full px-4 py-2 border border-border rounded-lg bg-background pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
              Unlock
            </Button>
          </form>

          <p className="text-xs text-center text-muted-foreground">This section is for authorized personnel only.</p>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/">
            <Button variant="outline" className="gap-2 bg-transparent">
              ← Back
            </Button>
          </Link>
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <Button
            onClick={() => {
              setIsAuthenticated(false)
              setPassword("")
            }}
            variant="outline"
            className="bg-transparent"
          >
            Logout
          </Button>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* District Selector */}
        <div className="mb-6 flex items-center gap-4">
          <label className="font-semibold">Filter by District:</label>
          <Select value={selectedDistrict} onValueChange={(v) => setSelectedDistrict(v as District)}>
            <SelectTrigger className="w-48 bg-background border-border">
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

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-6 border-b border-border">
          <button
            onClick={() => setActiveTab("volunteers")}
            className={`px-4 py-2 font-semibold border-b-2 transition-colors ${
              activeTab === "volunteers"
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            <Users className="inline-block h-5 w-5 mr-2" />
            Verify Volunteers ({filteredVolunteers.length})
          </button>
          <button
            onClick={() => setActiveTab("requests")}
            className={`px-4 py-2 font-semibold border-b-2 transition-colors ${
              activeTab === "requests"
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            <Shield className="inline-block h-5 w-5 mr-2" />
            Emergency Requests ({filteredRequests.length})
          </button>
          <button
            onClick={() => setActiveTab("camps")}
            className={`px-4 py-2 font-semibold border-b-2 transition-colors ${
              activeTab === "camps"
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            <Package className="inline-block h-5 w-5 mr-2" />
            Relief Camps ({filteredCamps.length})
          </button>
        </div>

        {/* Tab Content */}
        <div className="space-y-6">
          {/* Volunteers Tab */}
          {activeTab === "volunteers" && (
            <div>
              {filteredVolunteers.length === 0 ? (
                <Card className="p-8 text-center text-muted-foreground">
                  <p>No pending volunteers in {selectedDistrict}</p>
                </Card>
              ) : (
                <div className="grid gap-4">
                  {filteredVolunteers.map((volunteer) => (
                    <Card key={volunteer.id} className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-bold text-lg mb-2">{volunteer.name}</h3>
                          <div className="space-y-1 text-sm text-muted-foreground mb-3">
                            <p>Phone: {volunteer.phone}</p>
                            <p>Profession: {PROFESSIONS[volunteer.profession as keyof typeof PROFESSIONS]["en"]}</p>
                            <p>Availability: {volunteer.availability}</p>
                            <p>Applied: {volunteer.appliedAt}</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            onClick={() => handleApproveVolunteer(volunteer.id)}
                            className="bg-green-600 hover:bg-green-700 gap-2"
                          >
                            <CheckCircle className="h-4 w-4" />
                            Approve
                          </Button>
                          <Button
                            onClick={() => handleRejectVolunteer(volunteer.id)}
                            variant="outline"
                            className="gap-2 bg-transparent"
                          >
                            <X className="h-4 w-4" />
                            Reject
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Emergency Requests Tab */}
          {activeTab === "requests" && (
            <div>
              {filteredRequests.length === 0 ? (
                <Card className="p-8 text-center text-muted-foreground">
                  <p>No emergency requests in {selectedDistrict}</p>
                </Card>
              ) : (
                <div className="grid gap-4">
                  {filteredRequests.map((request) => (
                    <Card
                      key={request.id}
                      className={`p-4 border-l-4 ${
                        request.isSpam ? "border-l-destructive bg-red-50/50" : "border-l-blue-500"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="font-bold text-lg">{request.type}</h3>
                            {request.isSpam && (
                              <span className="flex items-center gap-1 text-xs bg-destructive/20 text-destructive px-2 py-1 rounded">
                                <AlertCircle className="h-3 w-3" /> SPAM
                              </span>
                            )}
                            <span
                              className={`text-xs px-2 py-1 rounded ${
                                request.status === "approved"
                                  ? "bg-green-500/20 text-green-700 dark:text-green-400"
                                  : "bg-amber-500/20 text-amber-700 dark:text-amber-400"
                              }`}
                            >
                              {request.status.toUpperCase()}
                            </span>
                          </div>
                          <p className="text-muted-foreground text-sm mb-2">{request.description}</p>
                          {!request.anonymous && (
                            <div className="text-sm text-muted-foreground mb-2">
                              <p>Reporter: {request.name}</p>
                              <p>Phone: {request.phone}</p>
                            </div>
                          )}
                          <div className="flex gap-4 text-sm text-muted-foreground">
                            <span>📍 {request.location}</span>
                            <span>🕐 {request.timestamp}</span>
                          </div>
                        </div>
                        <div className="flex flex-col gap-2">
                          {request.status === "pending" && (
                            <Button
                              onClick={() => handleApproveRequest(request.id)}
                              className="bg-green-600 hover:bg-green-700 gap-2"
                            >
                              <CheckCircle className="h-4 w-4" />
                              Approve
                            </Button>
                          )}
                          <Button
                            onClick={() => handleDeleteRequest(request.id)}
                            variant="outline"
                            className="gap-2 bg-transparent"
                          >
                            <Trash2 className="h-4 w-4" /> Delete
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Relief Camps Tab */}
          {activeTab === "camps" && (
            <div className="space-y-4">
              <Button onClick={() => setShowCampForm(true)} className="bg-green-600 hover:bg-green-700 gap-2">
                <Package className="h-4 w-4" />
                Add Relief Camp
              </Button>

              {filteredCamps.length === 0 ? (
                <Card className="p-8 text-center text-muted-foreground">
                  <p>No relief camps in {selectedDistrict}</p>
                </Card>
              ) : (
                <div className="grid gap-4">
                  {filteredCamps.map((camp) => (
                    <Card key={camp.id} className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-bold text-lg mb-2">{camp.name}</h3>
                          <div className="space-y-2 text-sm text-muted-foreground mb-3">
                            <p>Location: {camp.location}</p>
                            <p>
                              Occupancy: {camp.currentOccupancy} / {camp.capacity} people
                            </p>
                            <p>Contact: {camp.contactNumber}</p>
                            <p>Camp Type: {camp.campType}</p>
                          </div>
                          {/* Capacity bar */}
                          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                            <div
                              className="bg-blue-600 h-2 rounded-full"
                              style={{
                                width: `${(camp.currentOccupancy / camp.capacity) * 100}%`,
                              }}
                            />
                          </div>
                        </div>
                        <Button
                          onClick={() => handleDeleteCamp(camp.id)}
                          variant="outline"
                          className="gap-2 bg-transparent"
                        >
                          <Trash2 className="h-4 w-4" /> Delete
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {/* Add Camp Dialog */}
      <Dialog open={showCampForm} onOpenChange={setShowCampForm}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Relief Camp to {selectedDistrict}</DialogTitle>
          </DialogHeader>

          <form onSubmit={handleAddCamp} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold">Camp Name</label>
              <input
                type="text"
                required
                value={newCamp.name}
                onChange={(e) => setNewCamp({ ...newCamp, name: e.target.value })}
                placeholder="e.g., Central Relief Camp"
                className="w-full px-3 py-2 border border-border rounded-md bg-background"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold">Location</label>
              <input
                type="text"
                required
                value={newCamp.location}
                onChange={(e) => setNewCamp({ ...newCamp, location: e.target.value })}
                placeholder="e.g., School Grounds"
                className="w-full px-3 py-2 border border-border rounded-md bg-background"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold">Capacity</label>
              <input
                type="number"
                required
                value={newCamp.capacity}
                onChange={(e) => setNewCamp({ ...newCamp, capacity: e.target.value })}
                placeholder="e.g., 500"
                className="w-full px-3 py-2 border border-border rounded-md bg-background"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold">Contact Number</label>
              <input
                type="tel"
                required
                value={newCamp.contactNumber}
                onChange={(e) => setNewCamp({ ...newCamp, contactNumber: e.target.value })}
                placeholder="+94 77 123 4567"
                className="w-full px-3 py-2 border border-border rounded-md bg-background"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold">Camp Type</label>
              <Select value={newCamp.campType} onValueChange={(v) => setNewCamp({ ...newCamp, campType: v })}>
                <SelectTrigger className="bg-background border-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="shelter">Shelter Camp</SelectItem>
                  <SelectItem value="medical">Medical Camp</SelectItem>
                  <SelectItem value="relief">Relief Camp</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button type="submit" className="w-full bg-green-600 hover:bg-green-700">
              Add Camp
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
