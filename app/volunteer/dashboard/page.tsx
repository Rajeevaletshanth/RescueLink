"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Trash2, Plus, LogOut } from "lucide-react"
import { useRouter } from "next/navigation"
import type { District } from "@/lib/constants"

interface SafeZone {
  id: string
  name: string
  latitude: number
  longitude: number
  type: "shelter" | "medical" | "relief"
  capacity?: number
}

interface EmergencyRequest {
  id: string
  type: string
  district: District
  description: string
  timestamp: string
  name?: string
  phone?: string
}

export default function VolunteerDashboard() {
  const [volunteer, setVolunteer] = useState<any>(null)
  const [safeZones, setSafeZones] = useState<SafeZone[]>([])
  const [requests, setRequests] = useState<EmergencyRequest[]>([])
  const [showAddZone, setShowAddZone] = useState(false)
  const [newZone, setNewZone] = useState({ name: "", type: "shelter", capacity: "" })
  const router = useRouter()

  useEffect(() => {
    const currentVolunteer = localStorage.getItem("currentVolunteer")
    if (!currentVolunteer) {
      router.push("/volunteer/login")
      return
    }
    const vol = JSON.parse(currentVolunteer)
    setVolunteer(vol)

    const zones = JSON.parse(localStorage.getItem(`safeZones-${vol.district}`) || "[]")
    setSafeZones(zones)

    const allRequests = JSON.parse(localStorage.getItem("emergencyRequests") || "[]")
    setRequests(allRequests.filter((r: any) => r.district === vol.district))
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("currentVolunteer")
    router.push("/")
  }

  const handleAddSafeZone = (e: React.FormEvent) => {
    e.preventDefault()
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        const zone: SafeZone = {
          id: Date.now().toString(),
          name: newZone.name,
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          type: newZone.type as "shelter" | "medical" | "relief",
          capacity: newZone.capacity ? Number.parseInt(newZone.capacity) : undefined,
        }
        const updated = [...safeZones, zone]
        setSafeZones(updated)
        localStorage.setItem(`safeZones-${volunteer.district}`, JSON.stringify(updated))
        setShowAddZone(false)
        setNewZone({ name: "", type: "shelter", capacity: "" })
      })
    }
  }

  const handleDeleteRequest = (id: string) => {
    if (confirm("Delete this emergency request?")) {
      const updated = requests.filter((r) => r.id !== id)
      setRequests(updated)
      localStorage.setItem("emergencyRequests", JSON.stringify(updated))
    }
  }

  const handleDeleteSafeZone = (id: string) => {
    if (confirm("Delete this safe zone?")) {
      const updated = safeZones.filter((z) => z.id !== id)
      setSafeZones(updated)
      localStorage.setItem(`safeZones-${volunteer.district}`, JSON.stringify(updated))
    }
  }

  if (!volunteer) return <div className="flex items-center justify-center min-h-screen">Loading...</div>

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h1 className="text-2xl font-bold">Volunteer Dashboard</h1>
              <p className="text-sm text-muted-foreground">
                {volunteer.name} • {volunteer.district}
              </p>
            </div>
            <Button onClick={handleLogout} variant="outline" className="gap-2 bg-transparent">
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </div>

          <div className="flex items-center gap-2 text-xs sm:text-sm">
            <span className="text-muted-foreground">Working District:</span>
            <span className="font-semibold text-primary">{volunteer.district}</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-6 bg-card border border-border">
              <h2 className="text-xl font-bold mb-4">Emergency Requests in Your Area</h2>
              {requests.length === 0 ? (
                <p className="text-muted-foreground">No emergency requests in your district</p>
              ) : (
                <div className="space-y-3">
                  {requests.map((req) => (
                    <Card key={req.id} className="p-4 border border-border bg-card">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg">{req.type}</h3>
                          <p className="text-muted-foreground text-sm mt-1">{req.description}</p>
                          {!req.phone && <p className="text-muted-foreground text-sm mt-1">Anonymous Report</p>}
                          <p className="text-xs text-muted-foreground mt-2">{req.timestamp}</p>
                        </div>
                        <Button
                          onClick={() => handleDeleteRequest(req.id)}
                          variant="outline"
                          className="gap-2 bg-transparent text-destructive hover:bg-destructive/10"
                        >
                          <Trash2 className="h-4 w-4" />
                          Delete
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="p-6 bg-card border border-border">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">Safe Zones</h2>
                <Button onClick={() => setShowAddZone(true)} size="sm" className="gap-2 bg-primary hover:bg-primary/90">
                  <Plus className="h-4 w-4" />
                  Add
                </Button>
              </div>

              {safeZones.length === 0 ? (
                <p className="text-muted-foreground text-sm">No safe zones added yet</p>
              ) : (
                <div className="space-y-3">
                  {safeZones.map((zone) => (
                    <Card key={zone.id} className="p-3 border border-border bg-card">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <p className="font-semibold text-sm">{zone.name}</p>
                          <p className="text-xs text-muted-foreground mt-1 capitalize">{zone.type} Camp</p>
                          {zone.capacity && <p className="text-xs text-muted-foreground">Capacity: {zone.capacity}</p>}
                        </div>
                        <button
                          onClick={() => handleDeleteSafeZone(zone.id)}
                          className="text-destructive hover:bg-destructive/10 p-1 rounded"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </Card>

            <Card className="p-6 bg-card border border-border">
              <h3 className="font-bold mb-4">Your Profile</h3>
              <div className="space-y-2 text-sm">
                <p>
                  <span className="text-muted-foreground">Email:</span> {volunteer.email}
                </p>
                <p>
                  <span className="text-muted-foreground">Phone:</span> {volunteer.phone}
                </p>
                <p>
                  <span className="text-muted-foreground">Profession:</span> {volunteer.profession}
                </p>
                <p>
                  <span className="text-muted-foreground">Availability:</span> {volunteer.availability}
                </p>
              </div>
            </Card>
          </div>
        </div>
      </main>

      <Dialog open={showAddZone} onOpenChange={setShowAddZone}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Safe Zone</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleAddSafeZone} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold">Zone Name</label>
              <input
                type="text"
                required
                value={newZone.name}
                onChange={(e) => setNewZone({ ...newZone, name: e.target.value })}
                placeholder="e.g., Community Center"
                className="w-full px-3 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold">Type</label>
              <Select value={newZone.type} onValueChange={(v) => setNewZone({ ...newZone, type: v })}>
                <SelectTrigger className="bg-background border-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="shelter">Shelter</SelectItem>
                  <SelectItem value="medical">Medical Center</SelectItem>
                  <SelectItem value="relief">Relief Camp</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold">Capacity (Optional)</label>
              <input
                type="number"
                value={newZone.capacity}
                onChange={(e) => setNewZone({ ...newZone, capacity: e.target.value })}
                placeholder="e.g., 500"
                className="w-full px-3 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
              Add Safe Zone (Location will be captured)
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
