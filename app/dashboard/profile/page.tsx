"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface UserProfile {
  id: string
  email: string
  name: string
  phone: string
  address: string
  serviceNumber: string
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState<UserProfile | null>(null)

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "{}")
    if (!user.id) {
      window.location.href = "/login"
      return
    }
    setProfile(user)
    setFormData(user)
  }, [])

  const handleSave = () => {
    if (formData) {
      localStorage.setItem("user", JSON.stringify(formData))
      setProfile(formData)
      setIsEditing(false)
    }
  }

  if (!profile) return <div>Loading...</div>

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>User Profile</CardTitle>
          <Button
            variant={isEditing ? "outline" : "default"}
            onClick={() => (isEditing ? setIsEditing(false) : setIsEditing(true))}
          >
            {isEditing ? "Cancel" : "Edit Profile"}
          </Button>
        </CardHeader>
        <CardContent className="space-y-6">
          {isEditing ? (
            <div className="space-y-4">
              <div>
                <Label>Name</Label>
                <Input
                  value={formData?.name || ""}
                  onChange={(e) => setFormData({ ...formData!, name: e.target.value })}
                />
              </div>
              <div>
                <Label>Email</Label>
                <Input
                  type="email"
                  value={formData?.email || ""}
                  onChange={(e) => setFormData({ ...formData!, email: e.target.value })}
                />
              </div>
              <div>
                <Label>Phone</Label>
                <Input
                  value={formData?.phone || ""}
                  onChange={(e) => setFormData({ ...formData!, phone: e.target.value })}
                />
              </div>
              <div>
                <Label>Address</Label>
                <Input
                  value={formData?.address || ""}
                  onChange={(e) => setFormData({ ...formData!, address: e.target.value })}
                />
              </div>
              <div>
                <Label>Service Number</Label>
                <Input value={formData?.serviceNumber || ""} disabled />
              </div>
              <Button onClick={handleSave} className="w-full bg-blue-600 hover:bg-blue-700">
                Save Changes
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Name</p>
                  <p className="font-semibold text-lg">{profile.name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Email</p>
                  <p className="font-semibold text-lg">{profile.email}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Phone</p>
                  <p className="font-semibold text-lg">{profile.phone}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Service Number</p>
                  <p className="font-semibold text-lg">{profile.serviceNumber}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600">Address</p>
                <p className="font-semibold">{profile.address}</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
